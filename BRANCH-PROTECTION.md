# Branch Protection — Xgo Offline AI Starter

Recommended settings for the `main` branch if/when this project is hosted
on GitHub. These settings enforce the project rules: ask first, pull
request only, moelzy merges.

## Recommended rules for `main`

- **Require a pull request before merging** — no direct pushes.
  - Required approvals: **1**
  - Dismiss stale approvals when new commits are pushed: **on**
  - Require review from Code Owners: **on** (see `CODEOWNERS`)
- **Require status checks to pass before merging** — run `node test.js`
  (all checks must pass).
- **Require conversation resolution before merging:** on.
- **Require branches to be up to date before merging:** on.
- **Do not allow bypassing the above settings:** on (applies to everyone;
  the owner merges approved PRs himself).
- **Restrict who can push to matching branches:** owner only (moelzy).
- **Allow force pushes:** off.
- **Allow deletions:** off.

## Why

- Nobody codes on this project without asking first (`CONTRIBUTING.md`).
- Every change is reviewed and approved by moelzy before it lands.
- The test suite guards the honest-limits labels, official-links-only rule,
  and single-file offline design.
