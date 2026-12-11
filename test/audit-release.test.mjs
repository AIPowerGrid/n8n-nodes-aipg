// SPDX-FileCopyrightText: 2026 AI Power Grid
// SPDX-License-Identifier: MIT

import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import { evaluateAudit } from '../scripts/audit-release.mjs';

const policy = JSON.parse(
	await readFile(new URL('../scripts/host-peer-policy.json', import.meta.url), 'utf8'),
);

function fixture() {
	return {
		manifest: { version: '0.1.4', peerDependencies: { 'n8n-workflow': '*' }, files: ['dist'] },
		policy,
		versions: structuredClone(policy.modules),
		runtimeFiles: structuredClone(policy.runtimeFiles),
		now: new Date('2026-12-11T12:00:00Z'),
		report: {
			auditReportVersion: 2,
			metadata: { vulnerabilities: { total: 3 } },
			vulnerabilities: {
				'n8n-workflow': {
					name: 'n8n-workflow',
					severity: 'high',
					nodes: ['node_modules/n8n-workflow'],
					via: ['zod', '@n8n/expression-runtime'],
				},
				'@n8n/expression-runtime': {
					name: '@n8n/expression-runtime',
					severity: 'high',
					nodes: ['node_modules/@n8n/expression-runtime'],
					via: ['zod'],
				},
				zod: {
					name: 'zod',
					severity: 'high',
					nodes: ['node_modules/zod'],
					via: [
						{
							source: policy.source,
							name: 'zod',
							dependency: 'zod',
							severity: 'high',
							url: policy.advisory,
						},
					],
				},
			},
		},
	};
}

test('reports the reviewed upstream finding as unpatched, not clean', () => {
	assert.equal(evaluateAudit(fixture()).status, 'unpatched-host-peer-exception');
});

test('accepts a genuinely empty report without invoking the exception', () => {
	const context = fixture();
	context.report.vulnerabilities = {};
	context.report.metadata.vulnerabilities.total = 0;
	context.now = new Date('2028-01-01');
	assert.equal(evaluateAudit(context).status, 'clean');
});

for (const [name, mutate] of [
	[
		'new advisory',
		(c) => {
			c.report.vulnerabilities.zod.via[0].url = 'https://example.test/new-advisory';
		},
	],
	[
		'new package',
		(c) => {
			c.report.vulnerabilities.axios = { name: 'axios' };
			c.report.metadata.vulnerabilities.total++;
		},
	],
	[
		'changed fingerprint',
		(c) => {
			c.report.vulnerabilities.zod.via[0].source++;
		},
	],
	[
		'changed severity',
		(c) => {
			c.report.vulnerabilities.zod.severity = 'critical';
		},
	],
	[
		'unexpected nested path',
		(c) => {
			c.report.vulnerabilities.zod.nodes.push('node_modules/other/node_modules/zod');
		},
	],
	[
		'changed SDK',
		(c) => {
			c.versions['n8n-workflow'] = '3.6.1';
		},
	],
	[
		'changed runtime source',
		(c) => {
			c.runtimeFiles['nodes/AiPowerGrid/transport.ts'] = 'changed';
		},
	],
	[
		'added runtime source',
		(c) => {
			c.runtimeFiles['nodes/AiPowerGrid/new.ts'] = 'new';
		},
	],
	[
		'expired review',
		(c) => {
			c.now = new Date(policy.expiresAt);
		},
	],
	[
		'future review',
		(c) => {
			c.now = new Date('2026-12-10T00:00:00Z');
		},
	],
	[
		'different release',
		(c) => {
			c.manifest.version = '0.1.5';
		},
	],
	[
		'runtime dependency',
		(c) => {
			c.manifest.dependencies = { axios: '1.20.0' };
		},
	],
	[
		'optional runtime dependency',
		(c) => {
			c.manifest.optionalDependencies = { axios: '1.20.0' };
		},
	],
	[
		'bundled dependency',
		(c) => {
			c.manifest.bundledDependencies = ['zod'];
		},
	],
	[
		'new peer',
		(c) => {
			c.manifest.peerDependencies.other = '*';
		},
	],
	[
		'expanded package contents',
		(c) => {
			c.manifest.files.push('scripts');
		},
	],
	[
		'registry failure',
		(c) => {
			c.report.error = { code: 'E503' };
		},
	],
	[
		'unknown audit format',
		(c) => {
			c.report.auditReportVersion = 3;
		},
	],
	[
		'inconsistent report',
		(c) => {
			c.report.metadata.vulnerabilities.total = 0;
		},
	],
]) {
	test(`rejects ${name}`, () => {
		const context = fixture();
		mutate(context);
		assert.throws(() => evaluateAudit(context));
	});
}
