# Admin Helpers and Safety Guards

## CSV Export Safety
`server/src/utils/csvSanitizer.js` prefixes cells beginning with `=`, `+`, `-`, `@`, `\t`, or `\r` with a leading apostrophe to mitigate spreadsheet formula injection, then applies RFC-4180 quoting.

## Reservation Overlap Detection
`server/src/utils/reservationWindow.js` treats bookings as half-open intervals `[start, end)` so back-to-back reservations (e.g. `18:00–19:30` and `19:30–21:00`) do not conflict.

## Safe Pagination
`server/src/utils/pagination.js` clamps list queries to `maxLimit` (default `100`) and rejects non-positive page or limit inputs.