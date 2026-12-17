/**
 * Validates and normalizes bulk menu import arrays for tenant onboarding.
 */
export const validateBulkMenuRows = (rows = []) => {
  if (!Array.isArray(rows) || rows.length === 0) {
    return { validRows: [], errors: ['Menu import payload must be a non-empty array.'] };
  }

  const seenNames = new Set();
  const validRows = [];
  const errors = [];

  rows.forEach((row, idx) => {
    const name = String(row?.name || '').trim();
    const category = String(row?.category || 'General').trim();
    const price = Number(row?.price);

    if (name.length < 2) {
      errors.push(`Row ${idx + 1}: Dish name is too short.`);
      return;
    }
    if (!Number.isFinite(price) || price < 0) {
      errors.push(`Row ${idx + 1}: Invalid price for "${name}".`);
      return;
    }
    const key = `${category.toLowerCase()}::${name.toLowerCase()}`;
    if (seenNames.has(key)) {
      errors.push(`Row ${idx + 1}: Duplicate dish "${name}" in category "${category}".`);
      return;
    }
    seenNames.add(key);
    validRows.push({
      name,
      category,
      price: Math.round(price * 100) / 100,
      isVeg: Boolean(row?.isVeg),
      available: row?.available !== false,
    });
  });

  return { validRows, errors };
};