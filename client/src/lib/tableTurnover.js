/**
 * Formats an average table turnover time in minutes into a compact label.
 */
export function formatTurnoverMinutes(minutes) {
  const value = Math.max(0, Math.round(Number(minutes) || 0));
  if (value === 0) return '—';
  if (value < 60) return `${value}m`;
  const hrs = Math.floor(value / 60);
  const rem = value % 60;
  return rem === 0 ? `${hrs}h` : `${hrs}h ${rem}m`;
}