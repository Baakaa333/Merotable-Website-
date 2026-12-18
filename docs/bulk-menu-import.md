# Bulk Menu Import Validation

When onboarding a new restaurant with dozens of dishes, `validateBulkMenuRows` (`server/src/utils/menuImportValidator.js`) validates every item before touching MongoDB:

- Ensures dish names have at least 2 characters and prices are finite non-negative numbers.
- Deduplicates dishes case-insensitively within the same `category` (`category::name`).
- Defaults `available` to `true` and normalizes monetary prices to two decimal places.