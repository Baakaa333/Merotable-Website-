# Kitchen Display Workflow

The Kitchen view streams incoming diner orders in real time over WebSockets.

- **Ticket Queueing:** New orders arrive grouped by table number and submission timestamp.
- **Status Updates:** Kitchen staff advance tickets from `Queued` to `Preparing` and `Ready`, broadcasting live updates back to diners and floor staff.
- **Item Cancellations:** Cancelled line items are flagged immediately on active tickets so kitchen prep stays synchronized with table billing.
