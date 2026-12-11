# n8n Nodes for AI Power Grid

Use AI Power Grid in n8n workflows for text, image, video, and audio
generation. The node discovers currently advertised models instead of shipping
a stale model catalog.

## Credentials

Create a server-side API key in the
[Grid console](https://console.aipowergrid.io/dashboard/api-key). The key needs
the `account.read` and `inference.submit` scopes carried by ordinary
programmatic keys. `account.read` lets n8n validate the credential without
spending credit; `inference.submit` authorizes generation. Add it to an **AI
Power Grid API** credential in n8n. n8n stores the secret and adds it as a
bearer token. The key is never a workflow field.

Do not put the key in browser code, workflow JSON, expressions, prompts, or
screenshots. Give production workflows a separate, revocable key with only the
scopes they need.

## Operations

- **Generate Text** calls `/v1/chat/completions` and returns the completed
  OpenAI-style response. Standard n8n node executions do not relay SSE to the
  editor, so this operation deliberately uses `stream: false`.
- **Generate Image** calls `/v1/images/generations` for text-to-image. The
  first package does not claim img2img support because binary source handling
  needs a dedicated upload contract. Its model picker includes only workers
  advertising `txt2img`.
- **Generate Video** calls `/v1/videos/generations` for text-to-video.
  Its model picker excludes workers advertising only `img2video`.
- **Generate Audio** calls `/v1/audio/generations` for ACE-Step music, with
  optional lyrics and governed controls.

Image, video, and audio executions wait for the worker result and return the
Grid response, including result URLs and provenance metadata. Their request
timeouts follow Core's current modality deadlines. Use n8n queue mode and
worker execution timeouts appropriate for long media jobs.

## Example workflows

- **Support draft:** Manual Trigger -> AI Power Grid (`Generate Text`) ->
  Slack. Map the incoming support message into `Prompt`, then send
  `choices[0].message.content` to Slack for review.
- **Campaign artwork:** Schedule Trigger -> AI Power Grid (`Generate Image`)
  -> HTTP Request. Generate one image, then download the first returned result
  URL into n8n binary data for the next publishing step.
- **Podcast bumper:** Form Trigger -> AI Power Grid (`Generate Audio`) ->
  cloud storage. Map the submitted style notes into `Music Description`, use a
  short bounded duration, and store the returned audio URL.

Start with a Manual Trigger while building a workflow. Run one item, inspect
the Grid response in the output panel, and map only the fields needed by the
next node. Availability is dynamic, so select a currently advertised model
instead of relying on an old saved model name.

## Errors and credits

Grid HTTP errors are surfaced as n8n node errors. Common statuses are:

- `401`: invalid or revoked API key
- `402`: insufficient usable credits
- `404`: model no longer available
- `422`: request or model parameter is unsupported
- `429`: rate or concurrency limit reached
- `503`: no compatible worker is online

Fund the same Grid account at
[console.aipowergrid.io](https://console.aipowergrid.io/dashboard/funding).
Retry only operations your workflow can safely repeat; a media timeout does not
prove that the remote job failed.

## Privacy and positioning

Grid requests are routed to remote community-operated workers. Workers may be
able to inspect plaintext prompts, source material, and outputs. Do not send
secrets, personal or regulated data, or confidential source code unless a
separately verified confidential-compute deployment satisfies your needs.

This package is maintained by AI Power Grid. It does not imply a partnership
with or endorsement by n8n.

## Development

Node.js 22 or newer is required.

```bash
npm ci
npm test
npm run lint
npm run build
npm run audit:release
npm pack --dry-run
```

A release that changes runtime/API behavior must exercise one bounded request
in every changed operation before publication. A metadata-only patch whose
runtime source hashes match an already qualified release can reuse its recorded
live evidence; this is not a new live test. Credentialed checks spend account
credit and are not part of the default test suite:

```bash
AIPG_LIVE_E2E=1 npm run test:e2e:live
```

Use a disposable `account.read` + `inference.submit` key and revoke it after the
run. The live test does not print the key, prompts, generated media URLs, model
output, or account balance.

## Dependency security

The package bundles no third-party runtime dependency code. Its declared
`n8n-workflow` peer is provided by the n8n host. Version 0.1.4 corrects discovery
metadata while preserving the already qualified node runtime source.

The current official host SDK still carries an **unpatched upstream Zod3
advisory**. This release does not fix or certify the security of a user's n8n
installation. The full audit remains visible under a release-specific,
source-frozen and expiring disposition; new findings still block publishing.
See the [security scope and limits](https://github.com/AIPowerGrid/n8n-nodes-aipg/blob/main/SECURITY.md).
Follow n8n's host security updates independently of this node.

## Release

`@aipowergrid/n8n-nodes-aipg@0.1.4` is public with npm provenance from this
dedicated repository at commit `65ae856`. n8n's official community-package
scanner resolves that source and passes its provenance and package security
checks. The package was resubmitted to the Creator Portal on 2026-12-11 and is
awaiting manual review, not approved or verified. The scanner result does not
resolve the upstream host advisory documented above. Future
versions release only through `.github/workflows/publish.yml` and this
repository's npm OIDC Trusted Publisher. The workflow rejects a tag that does
not exactly match `package.json`, requires the release commit to be on `main`,
and reruns the package checks before publishing. The one-time bootstrap token
is revoked; do not restore a registry token.
