# MeroTable System Architecture

MeroTable is a multi-tenant QR-based restaurant ordering and table operations platform built with MongoDB, Express, React, Node.js, and Socket.io.

## Monorepo Layout

- `server/` — Express REST API, Mongoose models, JWT/OAuth auth, and Socket.io real-time rooms.
- `client/` — React + Vite + Tailwind CSS single-page application.
- `docs/` — Technical architecture, API, socket, and deployment references.

## Multi-Tenant Isolation

Every operational collection (`Table`, `MenuItem`, `Order`, `StaffCall`, `BillHistory`, `DayHistory`) carries a required `restaurantId` index so queries and WebSocket events stay strictly isolated per tenant.

## Request Lifecycle

1. Diners scan a table QR code (`/r/:slug/t/:qrToken`) without creating an account.
2. Orders write to MongoDB and broadcast immediately to kitchen and staff rooms.
3. Status transitions propagate back to the guest Order Tracker in real time.

## State Management

- Staff, kitchen, admin, and superadmin tokens use per-tab `sessionStorage` via Zustand so multiple roles can be tested side-by-side in separate browser tabs.
- Guest carts persist per table QR token.

## Media Handling

Admin menu item images support gallery uploads and live camera capture, compressed client-side to 600px JPEG payloads within the 5 MB JSON body limit.

## Bootstrap & Seeding

Running `npm run seed` inside `server/` idempotently ensures the Super Admin account record exists without touching tenant restaurant data.
