# scripts - release qualification

## Purpose

Build-time audit policy only; no script in this folder ships in the npm package.

## Contracts

- `audit-release.mjs` always runs and prints the real production/peer npm audit.
- Reject runtime dependencies, bundled dependencies, unexpected peers, audit
  transport errors and every unreviewed finding, regardless of severity.
- `host-peer-policy.json` is a release-specific, expiring disposition for the
  upstream n8n host SDK's unpatched Zod3 advisory, not a security fix. Preserve
  the exact SDK versions and reviewed runtime-source hashes. Never replace this
  with a general advisory, package-name or severity suppression.
- `SECURITY.md` owns scope, limits and renewal. Tests must exercise rejection
  paths. Changes to runtime source invalidate the exception.

## Verification

- `npm test`
- `npm run audit:release`
- Confirm `npm pack --dry-run` excludes scripts and the policy.
