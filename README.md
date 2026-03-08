# huly-agent-client

Typed Huly API client helpers for autonomous agents (REST + WebSocket).

This repository is a pragmatic, tested integration layer around the official Huly typed client:

- `@hcengineering/api-client`

## Goals

- Prefer **API automation** over browser automation (reliability, retries, speed)
- Keep a **small, maintainable** integration surface
- Encourage **per-agent identities** (auditability + permission isolation)
- Vault-friendly secret handling (Vaultwarden/Bitwarden CLI patterns)

## Status

Validated against a **self-hosted Huly** instance.

Working:

- Connect via `@hcengineering/api-client`
- Read/list issues (Tracker)
- Create Tracker issues programmatically

## Documentation

Start here:

- `docs/README.md`
- Auth & tokens: `docs/auth.md`
- Tracker specifics: `docs/tracker.md`
- Vaultwarden patterns: `docs/vaultwarden.md`
- Ops/troubleshooting: `docs/ops.md`

## Quickstart (CLI demo)

```bash
cd packages/cli
npm install

HULY_URL=https://huly.example.com \
HULY_WORKSPACE=my-workspace-slug \
HULY_EMAIL=agent@example.com \
HULY_PASSWORD='***' \
node run.mjs
```

## Security

- No secrets in this repo.
- Do not paste tokens/passwords into chat.

## License

GPL-3.0
