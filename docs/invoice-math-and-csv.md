# Invoice Calculation & Shift CSV Exports

## Consistent Client & Server Totals

To avoid rounding discrepancies between live browser previews and persisted MongoDB `BillHistory` settlements, both `client/src/lib/invoiceCalc.js` and `server/src/utils/billMath.js` follow identical rules:

1. Exclude cancelled line items (`status === 'cancelled'`).
2. Round intermediate monetary values (`subtotal`, `discount`, `serviceCharge`, `vat`, `grandTotal`) to two decimal places using `Number.EPSILON` stabilization.
3. Clamp discounts so taxable bases never become negative.

## Shift CSV Exports

Restaurant admins can export settled bills via `buildBillHistoryCsv` (`client/src/lib/csvExport.js`) for daily reconciliation in Excel, LibreOffice, or accounting ledgers.