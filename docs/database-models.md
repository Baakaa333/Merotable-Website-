# Database Models

MeroTable stores operational and CMS records in MongoDB via Mongoose schemas under `server/src/models/`.

## Restaurant & User Schemas

- `Restaurant` — Stores `name`, `slug`, `currency`, `subscriptionStatus`, `isDayOpen`, `dayStartedAt`, `dayEndedAt`, and `dayPinHash`.
- `User` — Stores `name`, `email`, `role`, `restaurantId`, `authProvider`, `googleId`, and reset code metadata.
