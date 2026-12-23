# AGENTS.md

This is a StartOS service-package repository — it builds a `.s9pk` for StartOS.

Develop it inside a StartOS packaging workspace created by `start-cli s9pk init-workspace`,
which provides the packaging guide and agent context one level up. If you're reading this in a
bare clone with no workspace, the full guide is at <https://docs.start9.com/packaging>.

## This repo

- **Keep `enablerest` and `auto-migrate-to-sql` at `true`, and health-check `/v1/status`, never the socket.** litd holds 8443 while it cannot reach LND; `/v1/status` needs `enablerest`, and without `auto-migrate-to-sql` litd waits on a stdin prompt nothing answers.
- **On an upstream bump, re-check `PARKED_PREFIX` against the `terminal.go` sites named in `startos/healthCheck.ts`, and that the image still ships `sh`, `kill` and `pidof`.** Don't swap in `pkill`: busybox matches argv, so `pkill -x litd` never matches `/bin/litd`.
- **In `main`, `const` the config only after the `rpcserver` merge, and never seed `remote.lnd.rpcserver` while LND's binding is absent.** The earlier `const` restarts on every start; a seeded address can't be told from a real one.
