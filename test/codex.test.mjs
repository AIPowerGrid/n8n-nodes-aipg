// SPDX-FileCopyrightText: 2026 AI Power Grid
// SPDX-License-Identifier: MIT

import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

import { AiPowerGrid } from '../dist/nodes/AiPowerGrid/AiPowerGrid.node.js';

const packageJson = JSON.parse(await readFile(new URL('../package.json', import.meta.url), 'utf8'));
const source = JSON.parse(
	await readFile(new URL('../nodes/AiPowerGrid/AiPowerGrid.node.json', import.meta.url), 'utf8'),
);

// https://docs.n8n.io/connect/create-nodes/build-your-node/reference/codex-files.md
const categories = new Set([
	'Data & Storage',
	'Finance & Accounting',
	'Marketing & Content',
	'Productivity',
	'Miscellaneous',
	'Sales',
	'Development',
	'Analytics',
	'Communication',
	'Utility',
]);

test('codex uses the actual scoped package and built runtime node names', () => {
	const node = new AiPowerGrid();
	assert.equal(source.node, `${packageJson.name}.${node.description.name}`);
	assert.equal(Number(source.nodeVersion), node.description.version);
});

test('codex uses only supported n8n categories', () => {
	assert.ok(Array.isArray(source.categories) && source.categories.length > 0);
	assert.equal(new Set(source.categories).size, source.categories.length);
	for (const category of source.categories) {
		assert.ok(categories.has(category), `Unsupported n8n category: ${category}`);
	}
});
