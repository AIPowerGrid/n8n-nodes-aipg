// SPDX-FileCopyrightText: 2026 AI Power Grid
// SPDX-License-Identifier: MIT

import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { readFile, readdir, realpath } from 'node:fs/promises';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

export function evaluateAudit({ report, manifest, policy, versions, runtimeFiles, now }) {
	assert.equal(report.auditReportVersion, 2, 'Unknown npm audit format');
	assert.equal(report.error, undefined, 'npm audit transport/registry error');
	for (const field of ['dependencies', 'optionalDependencies']) {
		assert.deepEqual(Object.keys(manifest[field] ?? {}), [], `Forbidden runtime ${field}`);
	}
	assert.deepEqual(manifest.peerDependencies, { 'n8n-workflow': '*' }, 'Unexpected host peer');
	assert.deepEqual(manifest.files, ['dist'], 'Unexpected package contents');
	for (const field of ['bundledDependencies', 'bundleDependencies']) {
		assert.deepEqual(manifest[field] ?? [], [], 'Bundled dependencies are forbidden');
	}
	const entries = Object.entries(report.vulnerabilities);
	assert.equal(report.metadata.vulnerabilities.total, entries.length, 'Inconsistent audit totals');
	if (entries.length === 0) return { status: 'clean', findings: 0 };

	assert.equal(manifest.version, policy.packageVersion, 'Exception is for another release');
	assert.ok(
		now >= new Date(policy.reviewedAt) && now < new Date(policy.expiresAt),
		'Expired or invalid review window',
	);
	assert.deepEqual(versions, policy.modules, 'Unreviewed host SDK versions');
	assert.deepEqual(
		runtimeFiles,
		policy.runtimeFiles,
		'Runtime source changed since reviewed release',
	);
	for (const [name, finding] of entries) {
		assert.ok(Object.hasOwn(policy.modules, name), `Unreviewed finding: ${name}`);
		assert.equal(finding.name, name);
		assert.equal(finding.severity, 'high', 'Advisory severity changed');
		assert.deepEqual(finding.nodes, [`node_modules/${name}`], 'Unreviewed module path');
		assert.ok(finding.via.length > 0, 'Missing advisory provenance');
		for (const via of finding.via) {
			if (typeof via === 'string') {
				assert.ok(
					Object.hasOwn(policy.modules, via) && Object.hasOwn(report.vulnerabilities, via),
					`Unreviewed advisory parent: ${via}`,
				);
			} else {
				assert.equal(name, 'zod');
				assert.equal(via.url, policy.advisory, 'New advisory requires review');
				assert.equal(via.source, policy.source, 'Advisory fingerprint changed');
				assert.equal(via.name, 'zod');
				assert.equal(via.dependency, 'zod');
				assert.equal(via.severity, 'high');
			}
		}
	}
	assert.ok(
		report.vulnerabilities.zod?.via.some(
			(via) => typeof via === 'object' && via.url === policy.advisory,
		),
		'Missing reviewed root advisory',
	);
	return {
		status: 'unpatched-host-peer-exception',
		findings: entries.length,
		advisory: policy.advisory,
		expiresAt: policy.expiresAt,
	};
}

async function snapshot(root) {
	const files = {};
	async function walk(relative) {
		for (const entry of await readdir(resolve(root, relative), { withFileTypes: true })) {
			const path = `${relative}/${entry.name}`;
			assert.ok(!entry.isSymbolicLink(), 'Runtime symlinks are not reviewed');
			if (entry.isDirectory()) await walk(path);
			else if (path !== 'nodes/AiPowerGrid/AiPowerGrid.node.json') {
				files[path] = createHash('sha256')
					.update(await readFile(resolve(root, path)))
					.digest('hex');
			}
		}
	}
	for (const folder of ['nodes', 'credentials', 'icons']) await walk(folder);
	return files;
}

async function main() {
	const root = fileURLToPath(new URL('../', import.meta.url));
	const json = async (path) => JSON.parse(await readFile(resolve(root, path), 'utf8'));
	const manifest = await json('package.json');
	const policy = await json('scripts/host-peer-policy.json');
	const versions = {};
	for (const name of Object.keys(policy.modules)) {
		versions[name] = (await json(`node_modules/${name}/package.json`)).version;
	}
	assert.ok(process.env.npm_execpath, 'Run through npm run audit:release');
	const audit = spawnSync(
		process.execPath,
		[process.env.npm_execpath, 'audit', '--omit=dev', '--json'],
		{ cwd: root, encoding: 'utf8', timeout: 120_000, maxBuffer: 10 * 1024 * 1024 },
	);
	assert.ifError(audit.error);
	assert.ok(audit.status === 0 || audit.status === 1, 'npm audit did not complete');
	process.stdout.write(audit.stdout);
	if (audit.stderr) process.stderr.write(audit.stderr);
	const result = evaluateAudit({
		report: JSON.parse(audit.stdout),
		manifest,
		policy,
		versions,
		runtimeFiles: await snapshot(root),
		now: new Date(),
	});
	console.log(JSON.stringify(result));
	if (result.findings) {
		console.warn(
			'UNPATCHED UPSTREAM HOST ADVISORY: not a zero-vulnerability claim. See SECURITY.md.',
		);
	}
}

if (process.argv[1] && (await realpath(process.argv[1])) === fileURLToPath(import.meta.url)) {
	await main();
}
