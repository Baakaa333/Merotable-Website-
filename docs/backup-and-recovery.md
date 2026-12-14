# Backup & Disaster Recovery

## MongoDB Snapshots
- Schedule daily `mongodump` backups for tenant menus, orders, settled table bills, and operational shift logs.
- Test restoration periodically against a staging database using `mongorestore --drop`.

## Uploaded Media Assets
- Back up uploaded menu item photographs alongside database snapshots so image paths remain consistent after recovery.
