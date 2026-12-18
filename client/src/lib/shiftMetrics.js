/**
 * Computes percentage change between current and previous day shift revenues.
 */
export const computeRevenueDeltaPercent = (currentRevenue = 0, previousRevenue = 0) => {
  const curr = Math.max(0, Number(currentRevenue || 0));
  const prev = Math.max(0, Number(previousRevenue || 0));
  if (prev === 0) return curr > 0 ? 100 : 0;
  return Math.round(((curr - prev) / prev) * 100);
};