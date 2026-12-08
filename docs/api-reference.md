# REST API Reference

All endpoints are prefixed with `/api` and return JSON responses.

## Health Check

- `GET /api/health` — Returns `{ status: "ok", app: "MeroTable", timestamp }` for uptime probes.

## Auth Endpoints (`/api/auth`)

- `POST /api/auth/login` — Email/password login for admin, kitchen, and staff.
- `POST /api/auth/google` — Google ID token login for Super Admin and optional customer sign-in.
- `GET /api/auth/me` — Returns current authenticated user profile.

## Password Reset Endpoints

- `POST /api/auth/forgot-password` — Issues a time-limited 6-digit reset code.
- `POST /api/auth/reset-password` — Verifies reset code and updates password hash.

## Public Website Endpoints (`/api/public`)

- `GET /api/public/site-config` — Fetches live landing page CMS configuration.
- `POST /api/public/onboarding-requests` — Submits a restaurant partnership inquiry from `/contact`.
