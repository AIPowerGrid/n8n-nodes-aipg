# Changelog

## 0.1.4 - 2026-12-11

### Fixed

- Use the complete scoped package name in the node codex identifier.
- Replace unsupported `AI` codex category with `Development`.
- Add codex metadata regression tests against the compiled node.

### Changed

- Refresh the official node CLI and locked n8n host SDK; update compatible
  Axios/redirect dependencies without changing the node runtime source.
- Use the repository's pinned npm version consistently in CI and publication.
- Record the current manual-review findings instead of the stale video status.

### Security

- Preserve the full audit output. One unpatched upstream host-SDK Zod3 advisory
  has an explicit, expiring disposition limited to this metadata-only version,
  exact SDK versions and unchanged previously published runtime source. New
  findings still block release. See `SECURITY.md`; no clean-host claim is made.

## 0.1.3 - 2026-08-30

- Publish from the dedicated repository with npm provenance and root-level
  credential source for Creator Portal verification.
