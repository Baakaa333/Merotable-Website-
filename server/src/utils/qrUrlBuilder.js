import { slugify } from './helpers.js';

export const buildDinerQrLink = ({ clientOrigin, restaurantSlug, tableToken }) => {
  const origin = String(clientOrigin || '').trim().replace(/\/+$/, '');
  const slug = slugify(restaurantSlug);
  const token = String(tableToken || '').trim();

  if (!origin || !slug || token.length < 8) {
    throw new Error('Cannot construct diner QR link: invalid origin, slug, or token.');
  }

  return `${origin}/menu/${encodeURIComponent(slug)}/${encodeURIComponent(token)}`;
};