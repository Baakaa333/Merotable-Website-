# Security & Access Control

Overview of authentication, tenant isolation, and operational safeguards across MeroTable.

## JWT & Per-Tab Session Isolation

- Staff, kitchen, admin, and superadmin sessions use signed JWT bearer tokens.
- Tokens are stored in browser `sessionStorage` so each browser tab holds an independent role session.
