/**
 * Namespaced browser storage keys to avoid collisions across multi-tab sessions.
 */
export const STORAGE_KEYS = Object.freeze({
  STAFF_AUTH_TOKEN: 'merotable.auth.token',
  STAFF_USER_PROFILE: 'merotable.auth.user',
  SOUND_MUTED: 'merotable.ui.soundMuted',
  dinerCart: (restaurantSlug, tableToken) =>
    `merotable.cart.${restaurantSlug || 'default'}.${tableToken || 'guest'}`,
  dinerSession: (tableToken) => `merotable.session.${tableToken || 'guest'}`,
});