# n8n-nodes-aipg - n8n community node

## Purpose

Native n8n community node for AI Power Grid text, image, video, and audio
generation. This package uses only the documented production `/v1` API and
keeps Grid credentials in n8n's encrypted credential store.

## Local Contracts

- Keep the production API base fixed to `https://api.aipowergrid.io/v1` and
  disable redirects on authenticated requests.
- Never expose a custom remote base URL or place API keys in node parameters.
- Discover text models from `/v1/models` and media models from
  `/v1/status/models`; do not hard-code availability claims.
- Ordinary n8n node executions return completed responses. Do not claim that
  this node relays token streaming through the editor.
- Preserve Core's bounds for token, image, video, and audio inputs. Unsupported
  source-media workflows must remain absent rather than silently dropping data.
- HTTP errors, including `401`, `402`, `404`, `422`, `429`, and `503`, must be
  surfaced to n8n so workflow error branches can handle them.
- Credential validation must call an authenticated, read-only endpoint. Public
  model discovery cannot prove that a key is valid.
- `CREATOR_PORTAL_SUBMISSION.md` owns the current provenance and verified-node
  intake checklist. A prepared checklist is not npm publication or Creator
  Portal acceptance.
- Codex metadata must use the exact scoped package name plus the runtime node
  name and only supported n8n categories. `test/codex.test.mjs` checks source
  metadata against the built node so these review requirements cannot regress.
- Version `0.1.4` was published with provenance and resubmitted on 2026-12-11.
  The official registry scanner passes; the portal confirms the team is
  reviewing the submission. Manual approval and verified status remain pending.
  `CREATOR_PORTAL_SUBMISSION.md` records the release commit and workflow.
- `SECURITY.md` owns the release-specific upstream host-peer disposition.
  `npm run audit:release` prints the raw peer audit and rejects every unreviewed
  finding. The single unpatched Zod3 advisory is never described as fixed or
  a clean host. Runtime changes, dependency changes and expiry invalidate the
  exception; do not replace it with a broad ignore or an incompatible override.
- `CREATOR_PORTAL_DEMO.md` owns the manual-review recording procedure, and
  `examples/creator-portal-review.json` is its credential-free workflow. Keep
  both pinned to the exact public package under review and free of secrets,
  account identifiers, wallet addresses, and credential IDs.

## Verification

- `npm ci`
- `npm test`
- `npm run lint`
- `npm run build`
- `npm run audit:release`
- `npm pack --dry-run`
- `AIPG_LIVE_E2E=1 npm run test:e2e:live` (explicitly authorized disposable
  key and credit spend only)
- This dedicated repository is the canonical source for the npm package. Do
  not make package changes in the former `grid-provider-integrations`
  subdirectory.
- Publish only through `.github/workflows/publish.yml` using a matching
  `n8n-nodes-aipg-vX.Y.Z` tag. Do not bypass provenance with local publishing.

## Child DOX Index

- [scripts/AGENTS.md](scripts/AGENTS.md) - fail-closed release audit policy.
