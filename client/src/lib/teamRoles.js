/**
 * Canonical display labels and capability descriptions for restaurant staff roles.
 */
export const TEAM_ROLE_META = Object.freeze({
  admin: {
    label: 'Restaurant Admin',
    summary: 'Full access to menu, tables, bills, shift PINs, and staff roster.',
  },
  staff: {
    label: 'Floor Staff',
    summary: 'Manage table sessions, respond to Call-Staff alerts, and settle bills.',
  },
  kitchen: {
    label: 'Kitchen (KDS)',
    summary: 'View live prep queue and advance order items from placed to ready.',
  },
});

export const getTeamRoleMeta = (role) =>
  TEAM_ROLE_META[String(role || '').toLowerCase()] || TEAM_ROLE_META.staff;