# Local Development Setup

## Prerequisites
- Node.js 18+
- Local or Atlas MongoDB instance

## Running Services
1. Install server and client dependencies:
   ```bash
   cd server && npm install
   cd ../client && npm install
   ```
2. Configure `.env` in `server/` (database URI, JWT secret, Google OAuth client ID) and `client/`.
3. Start backend and frontend development servers in separate terminals.
