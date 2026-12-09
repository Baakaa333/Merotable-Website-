# Database Models

MeroTable stores operational and CMS records in MongoDB via Mongoose schemas under `server/src/models/`.

## Restaurant & User Schemas

- `Restaurant` — Stores `name`, `slug`, `currency`, `subscriptionStatus`, `isDayOpen`, `dayStartedAt`, `dayEndedAt`, and `dayPinHash`.
- `User` — Stores `name`, `email`, `role`, `restaurantId`, `authProvider`, `googleId`, and reset code metadata.

## Table & MenuItem Schemas

- `Table` — Tracks `number`, `qrToken`, `currentSessionId`, and `status` (`available` / `occupied`).
- `MenuItem` — Tracks `name`, `category`, `price`, `imageUrl`, `isVeg`, `isAvailable`, and `isDeleted`.

## Order & StaffCall Schemas

- `Order` — Embeds line items (`name`, `price`, `quantity`, `notes`), `total`, `status`, `sessionId`, and optional customer info.
- `StaffCall` — Tracks `type` (`water`, `bill`, `help`), `status`, and resolution timestamps.

## BillHistory & DayHistory Schemas

- `BillHistory` — Immutable snapshot of settled table sessions (`tableNumber`, `items`, `total`, `clearedBy`, `clearedAt`).
- `DayHistory` — End-of-day ledger storing `startedAt`, `endedAt`, `ordersCount`, and `revenue`.

## SiteConfig & OnboardingRequest Schemas

- `SiteConfig` — Public marketing copy, partner showcase arrays, and Itahari contact channels.
- `OnboardingRequest` — Incoming prospective restaurant contact submissions.
