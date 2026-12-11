# Local Setup & Deployment Guide

Steps to configure and run MeroTable in local development and production environments.

## Prerequisites

- Node.js `>= 18`
- MongoDB `>= 6.0` running locally (`mongodb://127.0.0.1:27017/merotable`) or MongoDB Atlas
- Google Cloud OAuth 2.0 Web Client ID for Super Admin and optional customer sign-in

## Backend Environment (`server/.env`)

Copy `server/.env.example` to `server/.env` and configure `PORT`, `MONGO_URI`, `JWT_SECRET`, `CLIENT_URL`, `GOOGLE_CLIENT_ID`, and `SUPERADMIN_EMAIL`.

## Frontend Environment (`client/.env`)

Copy `client/.env.example` to `client/.env` and set `VITE_API_URL`, `VITE_SOCKET_URL`, and `VITE_GOOGLE_CLIENT_ID` matching the server.

## Mobile QR Testing Over HTTPS Tunnel

When testing phone QR scans across isolated Wi-Fi networks, expose port `5173` with Cloudflare Tunnel (`cloudflared tunnel --url http://127.0.0.1:5173`) and include the HTTPS tunnel origin in `CLIENT_URL`.

## Production Checklist

- Set a strong 32+ byte random `JWT_SECRET`.
- Configure `SUPERADMIN_EMAIL` to your authorized Google account.
- Serve the built React bundle over HTTPS behind Nginx, Cloudflare, or Vercel and point `/api` and `/socket.io` to the Node server.
