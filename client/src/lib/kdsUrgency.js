/**
 * Classifies kitchen tickets into visual urgency tiers based on elapsed minutes.
 */
export const KDS_THRESHOLDS = Object.freeze({
  warnMinutes: 10,
  criticalMinutes: 18,
});

export const getKdsTicketUrgency = (createdAt, now = Date.now()) => {
  const createdMs = new Date(createdAt).getTime();
  if (Number.isNaN(createdMs)) {
    return { level: 'fresh', elapsedMinutes: 0 };
  }
  const elapsedMinutes = Math.max(0, Math.floor((now - createdMs) / 60000));
  if (elapsedMinutes >= KDS_THRESHOLDS.criticalMinutes) {
    return { level: 'critical', elapsedMinutes };
  }
  if (elapsedMinutes >= KDS_THRESHOLDS.warnMinutes) {
    return { level: 'warning', elapsedMinutes };
  }
  return { level: 'fresh', elapsedMinutes };
};