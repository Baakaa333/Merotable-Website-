# Performance & Caching Guidelines

- **Menu Read Path:** Index `restaurantId` and `category` fields on menu collections so QR scans resolve under 100ms on mobile connections.
- **Socket Payloads:** Emit compact delta payloads for order stage transitions rather than broadcasting entire historical table sessions.
- **Static Assets:** Serve compressed WebP/JPEG dish thumbnails with cache headers enabled.
