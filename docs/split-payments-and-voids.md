# Split Tender Settlements & Void Auditing

## Multi-Tender Table Settlements

`validateSplitTenders` (`server/src/utils/splitPayment.js`) enables counter staff to settle a single table bill across mixed payment channels (for example, `NPR 1,000` via Fonepay QR + `NPR 300` in cash) using integer paisa arithmetic.

## Line-Item Cancellation Audits

Whenever an active order item is voided prior to settlement, `buildCancellationAudit` (`server/src/utils/cancellationAudit.js`) normalizes the reason code (`customer_changed_mind`, `out_of_stock`, `duplicate_order`, `kitchen_delay`, `other`) and records the acting staff member ID and timestamp.