# huly-agent-client

Typed Huly API client helpers for autonomous agents (REST + WebSocket).

## Goals

- Programmatic, reliable Huly automation for agents (prefer API over browser)
- Clean secret handling (Vaultwarden/Bitwarden CLI friendly)
- Small, maintainable integration surface

## What works (validated on a self-hosted Huly)

- Connect via `@hcengineering/api-client`
- Read/list issues (Tracker)
- Create issues programmatically

## Auth notes

Huly supports token auth, but **not all JWTs are accepted** by the API client as a `token`.
In our self-hosted setup, **email+password** reliably works to obtain the correct workspace token.

## Quickstart

```bash
cd packages/cli
npm install
HULY_URL=https://huly.example.com \
HULY_WORKSPACE=my-workspace-slug \
HULY_EMAIL=agent@example.com \
HULY_PASSWORD='***' \
node run.mjs
```

## License

GPL-3.0
