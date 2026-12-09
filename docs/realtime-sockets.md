# Real-Time Socket.io Events

MeroTable uses Socket.io rooms to synchronize guests, kitchen displays, floor staff, and restaurant admins without polling.

## Room Naming Conventions

- `rest_{restaurantId}_kitchen` — Receives live ticket placements, item cancellations, and menu stock updates.
- `rest_{restaurantId}_staff` — Receives order updates, guest calls, table clears, and day status changes.
- `table_{tableId}_{sessionId}` — Scopes order progress and table clear notifications to the active dining party.

## Client Join Events

- `join:staff` / `join:kitchen` — Joins authenticated tenant operational rooms.
- `join:table` — Subscribes a guest browser tab to `table_{tableId}_{sessionId}`.
