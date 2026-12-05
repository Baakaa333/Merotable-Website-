# MeroTable System Architecture

MeroTable is a multi-tenant QR-based restaurant ordering and table operations platform built with MongoDB, Express, React, Node.js, and Socket.io.

## Monorepo Layout

- `server/` — Express REST API, Mongoose models, JWT/OAuth auth, and Socket.io real-time rooms.
- `client/` — React + Vite + Tailwind CSS single-page application.
- `docs/` — Technical architecture, API, socket, and deployment references.

## Multi-Tenant Isolation

Every operational collection (`Table`, `MenuItem`, `Order`, `StaffCall`, `BillHistory`, `DayHistory`) carries a required `restaurantId` index so queries and WebSocket events stay strictly isolated per tenant.
