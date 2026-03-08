# Vaultwarden / Bitwarden CLI patterns

This repo intentionally does **not** include a Bitwarden dependency.

However, in an OpenClaw environment we often have Vaultwarden (Bitwarden-compatible) and the `bw` CLI available.

## Recommended pattern

- Store a single vault item per agent, e.g. `Huly (agent) - <email>`
  - `login.username` = email
  - `login.password` = password
  - custom field `api_token` (optional)
  - URI = `https://huly.example.com`

- At runtime:
  1. `bw unlock` (session)
  2. `bw get item ...`
  3. export env vars into the process (`HULY_EMAIL`, `HULY_PASSWORD`, optionally `HULY_TOKEN`)

## Example (bash)

```bash
export BW_SESSION="$(bw unlock --passwordenv VAULTWARDEN_PASSWORD --raw)"
item=$(bw get item "Huly (agent) - dariamergenbot@gmail.com")
export HULY_EMAIL=$(jq -r '.login.username' <<<"$item")
export HULY_PASSWORD=$(jq -r '.login.password' <<<"$item")
```

## Safety

- Never commit secrets.
- Never print secrets.
- Prefer storing tokens over passwords only when token semantics are confirmed.
