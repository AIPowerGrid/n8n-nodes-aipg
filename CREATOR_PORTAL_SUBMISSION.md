# n8n Creator Portal Submission

## Package

- npm name: `@aipowergrid/n8n-nodes-aipg`
- current npm version: `0.1.4`
- current intake: resubmitted 2026-12-11; manual approval pending
- canonical source: `AIPowerGrid/n8n-nodes-aipg`
- license: MIT
- operations: completed text, image, video, and audio generation
- credential: encrypted bearer key with `account.read` and
  `inference.submit`

## Publication path

`@aipowergrid/n8n-nodes-aipg@0.1.3` was published from this dedicated
repository with npm provenance using tag `n8n-nodes-aipg-v0.1.3`. Its Trusted
Publisher is:

- repository owner: `AIPowerGrid`
- repository: `n8n-nodes-aipg`
- workflow: `publish.yml`

The public package resolves to commit `c90d980`, and n8n's official
`@n8n/scan-community-package` scanner passes provenance, source retrieval, and
package security checks for `0.1.3`. A clean n8n `2.36.8` instance already
discovered and loaded all four operations from the package.

## Creator Portal evidence

### Published and resubmitted (2026-12-11)

- Release PR: [#9](https://github.com/AIPowerGrid/n8n-nodes-aipg/pull/9).
- Attested source: `65ae856b08cb2a0c57d518db613fb107435d2b82` on `main`,
  tagged `n8n-nodes-aipg-v0.1.4`.
- Provenance publication: [Actions run 48851162677](https://github.com/AIPowerGrid/n8n-nodes-aipg/actions/runs/48851162677),
  successful through the existing `publish.yml` Trusted Publisher. No registry
  token or local publish was used. npm briefly processed the accepted package
  before the public registry exposed the version.
- Public npm `0.1.4` reports that exact `gitHead` and a SLSA v1 provenance
  attestation. Tarball SHA-1: `13be8894ee5b7d8237ea6fe6f8871c5cb24dfc09`;
  20 files, 56,072 unpacked bytes.
- Official `@n8n/scan-community-package@1.6.1` passed the public release's
  provenance, attested source retrieval and artifact security checks. Its 11
  nonblocking optional-field layout warnings remain; this scan does not
  supersede the explicit unpatched host-SDK advisory in `SECURITY.md`.
- PR and post-merge package CI and full-history secret scans passed. Node 22
  and 24 regression suites passed: 46 tests, one opt-in live test skipped.
  No new Grid generations or credit spending occurred.
- After public artifact verification, the portal confirmation checkbox was
  selected and **Resubmit package** clicked once. The result visibly said
  **Thanks for uploading!** and **Our team is now reviewing your submission.**
  The portal says review can take up to four weeks and newer npm versions are
  normally detected within 24 hours. It did not request a replacement video.
- Manual approval, verified listing and n8n endorsement are **not** claimed.
  No email was sent.

### Manual-review findings addressed (2026-12-11)

Before resubmission, the signed-in portal reported automated review **Complete** and manual review
**Changes Required**. This supersedes the August **Awaiting Video** observation.
The reviewer found the package's API calls, security posture and README good
overall, and requested two changes in
`nodes/AiPowerGrid/AiPowerGrid.node.json`:

1. Use the exact scoped node identifier
   `@aipowergrid/n8n-nodes-aipg.aiPowerGrid` instead of the unscoped prefix.
2. Replace the unsupported `AI` category with a supported category. The
   `0.1.4` candidate uses `Development`.

The release checks source codex metadata against the built node and adds
regression coverage for both findings.
It changes no API requests, credentials or generation settings. The build CLI
and locked host peer are refreshed to compatible official versions.
The owner approved finishing the release and resubmission on 2026-12-11.
PR checks, provenance publication and registry verification completed before
the portal resubmission recorded above. No fresh video was requested, and no
email was sent.

Fresh qualification initially finds five high-severity audit entries in the
old host-peer lock. Official SDK3.5.3/node CLI1.5.5 and compatible dependencies
resolve the Axios/redirect findings. One upstream Zod3 advisory remains,
reported against Zod and two n8n parent packages; it is not fixed. `SECURITY.md`
records the explicit version0.1.4-only, source-frozen, expiring disposition.
CI and publication run the actual peer audit through `npm run audit:release`;
it prints the complete finding and fails on unreviewed changes. No advisory is
silently hidden, no dependency is moved into development, and no incompatible
Zod4 override or host-security claim is introduced.

Local candidate verification covers metadata, the scoped audit policy and HTTP
error handling against the refreshed SDK; the opt-in live test is
skipped, and build, lint, formatting, pack dry-run and diff checks pass. No Grid
credentials or paid requests are used. The official builder does not copy the
codex JSON into `dist`; the regression tests therefore check its attested source
metadata against the compiled node, rather than inventing a new build output.

### Historical qualification (2026-08-30)

- The official `@n8n/scan-community-package` scanner passes the public npm
  package, its GitHub provenance, the attested TypeScript source, and the
  shipped JavaScript artifact.
- `npm run lint`, `npm test`, `npm run build`, and `npm pack --dry-run` pass.
- The package has no runtime dependencies, as required for verified community
  nodes.
- A clean local n8n editor lists all four operations.
- The credential test calls authenticated read-only `/account/credits`; public
  model discovery is not used as proof that a key is valid.
- One bounded live request per advertised operation passes through the exact
  built transport with a disposable scoped key.
- HTTP `401`, `402`, `404`, `422`, `429`, and `503` remain visible to workflow
  error branches.
- Documentation states that standard n8n executions return completed text and
  do not relay token streaming through the editor.
- Documentation states that plaintext requests may be inspected by remote
  community workers and makes no n8n partnership claim.

The package and provenance are public. It was submitted, then resubmitted, to
the Creator Portal on 2026-08-30. The package's portal page is
[`/nodes/@aipowergrid%2Fn8n-nodes-aipg/integration`](https://creators.n8n.io/nodes/@aipowergrid%2Fn8n-nodes-aipg/integration).
The first automated review reported **Changes Required** with one finding:
`Can't find credential file in repo`. The credential source exists at
`n8n-nodes-aipg/credentials/AipgApi.credentials.ts` in npm's attested source
commit, while the published package contains
`dist/credentials/AipgApi.credentials.js`. The npm metadata uses the standard
`repository.directory: n8n-nodes-aipg` monorepo field, but the portal did not
resolve it. Version `0.1.3` therefore points npm directly at this dedicated
repository, where `credentials/AipgApi.credentials.ts` is at the root.

The resubmitted `0.1.3` package passed the Creator Portal's automated review.
On 2026-08-30 an uncut demonstration appeared to be submitted, and the
disposable scoped Grid key used for that recording was revoked successfully.
The last observation on 2026-08-30 EDT was **Awaiting Video**, not **Under
Review**; that historical record did not establish durable video submission.
The December manual-review feedback above is now authoritative. If another
recording is requested, it must show the exact public npm package, masked
credential validation, direct text generation and an AI-agent tool call.
Neither the historical qualification nor the requested metadata fixes are
manual approval, permission to publish as verified, or n8n endorsement. Do not
claim acceptance until the portal reports **Approved For Publish**.

The credential-free reviewer workflow is
[`examples/creator-portal-review.json`](examples/creator-portal-review.json),
and the exact recording sequence and secret-handling rules are in
[`CREATOR_PORTAL_DEMO.md`](CREATOR_PORTAL_DEMO.md). A disposable local n8n
`2.36.8` instance has installed the exact public `0.1.3` package successfully.

### Reverification on 2026-08-30

- `npx @n8n/scan-community-package @aipowergrid/n8n-nodes-aipg` passed
  provenance, source retrieval, and package security checks for public version
  `0.1.3`.
- The scanner resolved the attested source to repository commit `c90d980`.
- `npm run lint`, `npm test`, and `npm pack --dry-run` passed after updating
  the development-only `@n8n/node-cli` toolchain to `0.46.0` on `main`.
- `npm audit --omit=dev` reports zero production dependency advisories. The
  published package still has no runtime dependencies.

## Portal field pack

The values below are the historical portal copy used for the submitted package.
The portal's `AI` category is distinct from the node codex category, which must
use n8n's supported values and is `Development` in `0.1.4`. The Creator
Portal's current field names and package status remain authoritative.

- **npm package:** `@aipowergrid/n8n-nodes-aipg`
- **Display name:** `AI Power Grid`
- **Short description:** `Generate text, images, video, and audio with community-powered models through the AI Power Grid API.`
- **Category:** `AI`
- **Source repository:** `https://github.com/AIPowerGrid/n8n-nodes-aipg`
- **Documentation:** `https://github.com/AIPowerGrid/n8n-nodes-aipg#readme`
- **API key console:** `https://console.aipowergrid.io/dashboard/api-key`
- **Support:** `https://github.com/AIPowerGrid/n8n-nodes-aipg/issues`
- **License:** `MIT`

Long description:

> AI Power Grid connects n8n workflows to open text, image, video, and audio
> models served by community-operated workers. The node discovers currently
> available models, keeps API credentials in n8n's encrypted credential store,
> returns completed generation responses, and surfaces Grid HTTP errors to
> normal workflow error branches. Requests are sent to remote workers, so users
> should not submit secrets or regulated data without a separately verified
> confidential-compute deployment.

Do not claim Creator Portal acceptance, n8n endorsement, token streaming, or
confidential inference in the submission.

## Portal submission

`@aipowergrid/n8n-nodes-aipg` was submitted through
[creators.n8n.io/nodes](https://creators.n8n.io/nodes). The earlier automated
qualification covered the following requirements; the manual codex findings
were addressed in the published and resubmitted `0.1.4` release above:

- scoped package name follows `@<scope>/n8n-nodes-*`
- `n8n-community-node-package` keyword and `n8n` manifest entries are present
- public MIT source repository matches npm metadata
- package has no runtime dependencies or file-system/environment access
- English README includes credentials, operations, examples, errors, and
  privacy guidance
- publication comes from GitHub Actions with npm provenance

The Creator Portal may email an ownership token to the package author or
maintainer address. Never place that token in source, issues, screenshots, or
workflow JSON. Portal submission does not require an npm login or npm token.
