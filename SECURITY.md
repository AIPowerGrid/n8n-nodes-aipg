# Security Policy

Please report suspected vulnerabilities privately through GitHub's security
advisory form for this repository. Do not open a public issue containing API
keys, private prompts, customer data, wallet secrets, or exploit details.

Revoke any exposed Grid API key immediately in the Grid console. AI Power Grid
will acknowledge actionable reports and coordinate remediation and disclosure
with the reporter.

## Release dependency scope

The npm node bundles no third-party runtime dependency code and declares no
direct or optional runtime dependencies. `n8n-workflow` remains the existing
host-provided runtime peer; n8n owns that SDK and its expression engine.
This package does not bundle or patch the n8n host, and cannot remediate a user's
existing n8n installation by publishing a metadata update.

### 0.1.4 qualification

The compatible lock refresh uses official stable `n8n-workflow@3.5.3`,
`@n8n/expression-runtime@1.5.3`, Axios 1.20.0, follow-redirects 1.16.3 and the
official node CLI 1.5.5. It fixes the old Axios/redirect findings without an
incompatible validator override or changes to the node's runtime source.

One upstream host advisory remains **unpatched**:
[GHSA-mrhx-c7xc-m3w5](https://github.com/advisories/GHSA-mrhx-c7xc-m3w5),
reported against Zod 3.25.76 and its two n8n parents. Even the current official
n8n SDK still requires Zod3. This is not claimed fixed, non-exploitable in n8n,
or a zero-vulnerability build. Host operators must follow n8n's security updates;
this package must not be advertised as securing the n8n runtime.

The owner-approved metadata release uses an explicit, temporary host-peer
disposition rather than forcing Zod4 into n8n. `npm run audit:release` always
runs and prints the actual `npm audit --omit=dev --json` report. It permits only
that exact advisory fingerprint, the three exact host module versions/paths,
version 0.1.4, and runtime/credential/icon bytes matching the previously published
0.1.3 source commit `c90d980ae41c138faeb4c193381ff07de56245a7`. It expires on
2027-01-11 UTC. Any new finding, package dependency, SDK version, runtime source,
audit failure or expiry blocks release. It logs `unpatched-host-peer-exception`,
never `clean`, when using this disposition. Tests cover fail-closed cases.

This exception is not a general allowlist and cannot authorize a future feature
release. Renewing it requires a new exposure review and operator decision. Drop
it when upstream supplies a compatible patched SDK; do not move findings into
development dependencies, hide audit output, add broad ignores or weaken TLS.
Development-only audit findings remain visible during lockfile installation;
this release makes no claim that all upstream build-tool dependencies are clean.
