# Contributing

1. Keep `client/` UI components modular and decoupled from direct HTTP config constants.
2. Validate server request bodies and enforce role middleware (`Super Admin`, `Restaurant Admin`, `Staff`, `Kitchen`) on every protected route.
3. Update relevant guides under `docs/` whenever API routes, socket payloads, or role rules change.
