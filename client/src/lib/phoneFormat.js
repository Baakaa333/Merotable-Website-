/**
 * Formats a Nepali mobile number into a readable 10-digit display string.
 */
export function formatNepalPhone(raw) {
  const digits = String(raw ?? '').replace(/\D/g, '').replace(/^977/, '');
  if (digits.length === 10) {
    return `${digits.slice(0, 3)}-${digits.slice(3, 6)}-${digits.slice(6)}`;
  }
  return String(raw ?? '').trim();
}