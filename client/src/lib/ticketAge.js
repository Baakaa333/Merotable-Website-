/**
 * Classifies a kitchen ticket elapsed time into an urgency tier.
 */
export function classifyTicketAge(elapsedMinutes) {
  const mins = Math.max(0, Number(elapsedMinutes) || 0);
  if (mins >= 20) return { level: 'critical', label: `${Math.floor(mins)}m (late)` };
  if (mins >= 10) return { level: 'warning', label: `${Math.floor(mins)}m` };
  return { level: 'normal', label: `${Math.floor(mins)}m` };
}