// SPDX-FileCopyrightText: 2026 AI Power Grid
// SPDX-License-Identifier: MIT

import assert from 'node:assert/strict';
import test from 'node:test';
import { AiPowerGrid } from '../dist/nodes/AiPowerGrid/AiPowerGrid.node.js';
import { gridApiRequest } from '../dist/nodes/AiPowerGrid/transport.js';

for (const statusCode of [401, 402, 404, 422, 429, 503]) {
	const failure = { statusCode, message: `Grid returned HTTP ${statusCode}` };
	const context = {
		helpers: {
			httpRequestWithAuthentication: async () => {
				throw failure;
			},
		},
		getInputData: () => [{ json: {} }],
		getNodeParameter: (name, _index, fallback) =>
			({
				operation: 'text',
				textModel: 'auto',
				textPrompt: 'Hermetic error fixture',
				maxTokens: 16,
				temperature: 0,
			})[name] ?? fallback,
		getNode: () => ({
			id: 'fixture-node',
			name: 'AI Power Grid',
			type: '@aipowergrid/n8n-nodes-aipg.aiPowerGrid',
			typeVersion: 1,
			position: [0, 0],
		}),
		continueOnFail: () => false,
	};

	test(`transport preserves HTTP ${statusCode} errors`, async () => {
		await assert.rejects(
			gridApiRequest.call(context, 'GET', '/models'),
			(error) => error === failure,
		);
	});

	test(`node exposes HTTP ${statusCode} to n8n workflow error branches`, async () => {
		await assert.rejects(new AiPowerGrid().execute.call(context), (error) => {
			assert.equal(error.name, 'NodeApiError');
			assert.equal(String(error.httpCode), String(statusCode));
			assert.equal(error.context.itemIndex, 0);
			return true;
		});
	});
}
