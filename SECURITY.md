# Security Policy

- **Authentication:** Super Admin endpoints require verified Google OAuth tokens; operational day controls require bcrypt/crypto-hashed PIN verification.
- **Secrets Management:** Never commit `.env` files, OAuth client secrets, or database connection strings containing credentials.
- **Payload Hardening:** Express body parsers enforce explicit size caps to mitigate oversized payload abuse.
