/**
 * Computes live floor summary counts across vacant, occupied, and billing tables.
 */
export const summarizeFloorTables = (tables = []) => {
  let vacant = 0;
  let occupied = 0;
  let needsAttention = 0;

  for (const table of tables) {
    if (table?.hasActiveCall || table?.billRequested) {
      needsAttention += 1;
    }
    if (table?.status === 'occupied' || table?.currentSessionId) {
      occupied += 1;
    } else {
      vacant += 1;
    }
  }

  const total = tables.length;
  const occupancyRate = total === 0 ? 0 : Math.round((occupied / total) * 100);

  return {
    total,
    vacant,
    occupied,
    needsAttention,
    occupancyRate,
  };
};