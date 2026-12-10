# Troubleshooting

Common issues and quick fixes when developing or operating MeroTable.

## Windows PowerShell `npm.ps1` Execution Policy

If PowerShell blocks `npm` scripts with `PSSecurityException`, invoke `npm.cmd run dev` directly or run commands from Command Prompt (`cmd.exe`).

## Stale Printed QR Codes After Tunnel Restart

Quick tunnels generate a new `*.trycloudflare.com` hostname on restart. Update `CLIENT_URL` in `server/.env`, restart the API, and re-download table QR cards from Admin -> Tables.

## Guest Ordering Blocked (`DAY_CLOSED`)

If guests see that ordering is closed, open Admin and click **Start the Day** using the restaurant 4–6 digit PIN (default `1234`, configurable in Settings).

## Google Sign-In Origin Mismatch

Ensure both `http://localhost:5173` and your public HTTPS domain are listed under **Authorized JavaScript origins** in Google Cloud Console.
