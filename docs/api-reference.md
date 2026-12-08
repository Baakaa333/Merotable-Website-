# REST API Reference

All endpoints are prefixed with `/api` and return JSON responses.

## Health Check

- `GET /api/health` — Returns `{ status: "ok", app: "MeroTable", timestamp }` for uptime probes.
