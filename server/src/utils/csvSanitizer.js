/**
 * Neutralizes spreadsheet formula prefixes (=, +, -, @, tab, CR)
 * and escapes RFC-4180 quotes for safe CSV exports.
 */
export function sanitizeCsvCell(value) {
  let str = String(value ?? '');
  if (/^[=+\-@\t\r]/.test(str)) {
    str = `'${str}`;
  }
  const escaped = str.replace(/"/g, '""');
  return /[",\n\r]/.test(escaped) ? `"${escaped}"` : escaped;
}