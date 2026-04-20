# Security & Access Control

Overview of authentication, tenant isolation, and operational safeguards across MeroTable.

## JWT & Per-Tab Session Isolation

- Staff, kitchen, admin, and superadmin sessions use signed JWT bearer tokens.
- Tokens are stored in browser `sessionStorage` so each browser tab holds an independent role session.

## Multi-Tenant Data Boundaries

- Protected API routes scope every query and mutation to the authenticated user `restaurantId`.
- Socket.io rooms namespace broadcasts by `rest_{restaurantId}_*` and `table_{tableId}_{sessionId}`.

## Google OAuth Verification

- Super Admin login enforces server-side Google ID token verification against `GOOGLE_CLIENT_ID` and `SUPERADMIN_EMAIL`.
- Password-based login is explicitly disabled for Super Admin accounts.

## Operational PIN & Payload Limits

- Starting and ending a restaurant business day requires verifying a bcrypt-hashed 4–6 digit PIN.
- Express disables `x-powered-by` and caps JSON request bodies at `5mb` with explicit `413` error handling.
