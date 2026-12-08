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

## Public Guest QR Endpoints

- `GET /api/public/r/:slug/t/:qrToken` — Resolves restaurant, active table session, menu items, and open orders.
- `POST /api/public/r/:slug/t/:qrToken/orders` — Places a new guest order when the business day is open.
- `POST /api/public/r/:slug/t/:qrToken/calls` — Sends a water, bill, or assistance call to floor staff.

## Order Endpoints (`/api/orders`)

- `GET /api/orders` — Lists active orders for the authenticated tenant.
- `PATCH /api/orders/:id/status` — Transitions order status (`placed`, `preparing`, `ready`, `served`, `cancelled`).
- `DELETE /api/orders/:id/items/:itemIndex` — Cancels a single line item from an order (staff/admin).

## Staff Call Endpoints (`/api/calls`)

- `GET /api/calls` — Lists pending guest assistance calls.
- `PATCH /api/calls/:id/resolve` — Marks a guest table call resolved and notifies floor dashboards.

## Table Endpoints (`/api/tables`)

- `GET /api/tables` — Returns tenant tables enriched with active session orders, item counts, and running bill totals.
- `POST /api/tables/:id/clear` — Archives settled session bill into `BillHistory` and rotates table session.

## Menu Availability Endpoints (`/api/menu`)

- `GET /api/menu` — Lists tenant menu catalog.
- `PATCH /api/menu/:id/availability` — Toggles `isAvailable` stock state in real time.

## Admin Overview & Day Control (`/api/admin`)

- `GET /api/admin/overview` — Aggregates today orders, revenue, recent activity, and `DayHistory`.
- `POST /api/admin/day/start` — Verifies PIN and opens ordering for the business day.
- `POST /api/admin/day/end` — Verifies PIN, archives daily metrics to `DayHistory`, and closes ordering.

## Admin Billing & Table Management

- `GET /api/admin/bill-history` — Lists archived settled table bills.
- `POST /api/admin/tables` — Creates a new numbered table with generated QR token.
- `DELETE /api/admin/tables/:id` — Deletes an unoccupied table.

## Admin Menu & Team CRUD

- `POST /api/admin/menu`, `PUT /api/admin/menu/:id`, `DELETE /api/admin/menu/:id` — Manages dishes and photos.
- `GET /api/admin/team`, `POST /api/admin/team`, `PATCH /api/admin/team/:id`, `DELETE /api/admin/team/:id` — Manages staff and kitchen users.

## Admin Settings

- `PATCH /api/admin/settings` — Updates restaurant name, contact details, currency, and custom 4–6 digit day PIN.

## Super Admin Endpoints (`/api/superadmin`)

- `GET /api/superadmin/restaurants`, `POST /api/superadmin/restaurants` — Lists and provisions tenant restaurants + admin users.
- `PATCH /api/superadmin/restaurants/:id/status` — Toggles `active` / `suspended` subscription status.

## Super Admin Inbox & CMS

- `GET /api/superadmin/onboarding-requests`, `PATCH /api/superadmin/onboarding-requests/:id` — Reviews incoming contact leads.
- `GET /api/superadmin/site-config`, `PUT /api/superadmin/site-config` — Reads and updates public website CMS fields.

## Error Response Format

Errors return `{ message, code? }` with semantic HTTP codes (`400` validation, `401` auth, `403` role/day/subscription gate, `404` missing route, `409` duplicate key, `413` oversized payload).
