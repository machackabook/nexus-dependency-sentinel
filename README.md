# NEXUS DEPENDENCY SENTINEL

Run `node sentinel.mjs [path/to/package.json]` for an offline dependency inventory. Add `--strict` to return a failing exit status when floating dependency declarations are found. `node sentinel.mjs --self-test` checks the audit rules. It does not install or modify packages.

## Runtime requirements

- Node.js 20 or newer
- No third-party runtime dependencies

## Scope and safety

This repository starts with a small executable baseline. Integrations must be added behind explicit interfaces, validated inputs, least-privilege credentials, and reproducible tests. No secrets belong in source control.
