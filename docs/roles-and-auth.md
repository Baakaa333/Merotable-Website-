# Roles & Authentication

MeroTable enforces strict role-based access control across five distinct actor types.

## Super Admin

- Authenticates exclusively through compulsory Google OAuth (`/login?role=superadmin`).
- Provisions restaurant tenants, manages subscriptions, reviews inquiries, and edits public website content.

## Restaurant Admin

- Provisioned by Super Admin and authenticates with email + password.
- Controls business day opening/closing via 4–6 digit PIN, menu items, QR tables, team accounts, and billing.

## Kitchen Staff

- Created by Restaurant Admin under Team settings.
- Operates the live Kitchen Display System (`/kitchen`), advancing tickets from `placed` to `preparing` and `ready`, and toggling dish stock.

## Floor Staff

- Created by Restaurant Admin under Team settings.
- Responds to guest calls, delivers `ready` dishes (`served`), cancels erroneous line items, and settles/clears table bills.

## Guests / Customers

- Zero-login QR ordering by default when scanning a table link.
- Optional Google Sign-In attaches customer display name and profile to table orders.

## Password Recovery

Staff, kitchen, and admin users can request a 6-digit reset code from `/forgot-password` to set a new password.

## Session Storage Strategy

Per-tab `sessionStorage` prevents cross-tab token overwrites when running Admin, Kitchen, and Staff dashboards simultaneously on one workstation.
