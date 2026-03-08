# Auth & tokens

This project targets the official typed client:

- `@hcengineering/api-client`

It supports two connection styles:

- **REST**: `connectRest(baseUrl, { ... })`
- **WebSocket**: `connect(baseUrl, { ... })`

## What worked in our self-hosted environment

On `https://huly.boredlabs.co` we observed:

- `connectRest(..., { email, password, workspace })` works reliably.
  - The client obtains a **workspace token** internally.
- `connectRest(..., { token, workspace })` may fail with `Login failed` if the token is not the expected *workspace token*.
  - Some JWTs you can copy from the UI are **session tokens**, not the same thing.

### Recommendation

For autonomous agents:

1. Prefer **per-agent Huly user accounts** (auditability, permissions, attribution).
2. Store credentials / tokens in a vault (Vaultwarden / Bitwarden).
3. Use **email+password** to bootstrap a correct workspace token unless you have a confirmed working token type.

## Workspace slug

The `workspace` option is the workspace slug you see in URLs:

```
https://huly.example.com/workbench/<workspace>
```

Example from our setup:

- `boredlabs-69ad2c06-c067ae0d07-d4a22e`

## Security notes

- **Do not paste tokens/passwords into chat**.
- Treat pasted tokens as compromised and rotate/revoke.
- Never commit `.env` files or secrets.

## Environment variables

The CLI example uses:

- `HULY_URL` (base URL)
- `HULY_WORKSPACE` (workspace slug)
- `HULY_EMAIL`
- `HULY_PASSWORD`

Token-only auth (`HULY_TOKEN`) can be added once the token type is confirmed.
