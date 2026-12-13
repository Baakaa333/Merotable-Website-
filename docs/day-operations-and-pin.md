# Operational Day Controls & PIN Security

Restaurant administrators control daily trading windows using **Start Day** and **End Day** actions.

- **PIN Verification:** Operational day transitions require a hashed management PIN verified server-side.
- **End-of-Day Reconciliation:** Closing an operational day archives completed table bills, summarizes daily revenue, and prevents after-hours QR order submissions.
- **Audit History:** Every Start/End Day event records timestamps and shift totals in operational history.
