# End-to-End QA Testing Checklist

- [ ] Super Admin signs in via Google OAuth and updates Website Control Panel settings.
- [ ] Restaurant Admin opens operational day with valid PIN (`Start Day`).
- [ ] Diner scans Table QR code, adds menu items with photos, and submits an order.
- [ ] Kitchen Display receives the live socket event and transitions status to `Preparing` -> `Ready`.
- [ ] Diner drags and taps `Call Staff`; Floor Staff receives and resolves the table alert.
- [ ] Admin reviews aggregated Table Bill, cancels one test item, settles bill, and runs `End Day`.
