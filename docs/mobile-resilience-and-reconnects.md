# Mobile Resilience & Socket Reconnect Strategy

## Exponential Backoff (`getReconnectDelayMs`)

Restaurant guests frequently switch between cellular data and indoor cafe Wi-Fi. `client/src/lib/networkRetry.js` spaces reconnect probes exponentially from `600ms` up to a `12s` ceiling to prevent connection storms during router blips.

## Low-Bandwidth Socket Deltas (`toOrderSocketDelta`)

`server/src/utils/socketPayload.js` emits compact status delta payloads (`_id`, `tableId`, `tableNumber`, `status`, `updatedAt`, `itemCount`) so kitchen tablets and mobile OrderTrackers stay responsive even on congested networks.