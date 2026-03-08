# Ops & troubleshooting

## Known-good stack

- Node.js 22+
- `@hcengineering/api-client`

## Common errors

### `Login failed`

Usually means the token you provided is not the expected token type for `connectRest`.

Workaround:

- Use `email + password` to connect and let the client obtain a workspace token.

### `createDoc cannot be used for objects inherited from AttachedDoc`

Issues are `AttachedDoc` → use `addCollection` (see `docs/tracker.md`).

### Missing `identifier/number`

If you create an issue without allocating `number/identifier` (and the backend doesn’t auto-assign), it will exist but not show as `HULY-N`.

Workaround:

- allocate from project `sequence` and set `number/identifier` explicitly (current CLI behavior).

## API vs browser automation

API is preferred for reliability. Browser automation is still useful as a fallback for:

- features not exposed in the typed API
- one-off administrative UI tasks

## Version drift

Huly packages can drift in versions.
If you see type shape changes (e.g. module default exports), pin versions and upgrade intentionally.
