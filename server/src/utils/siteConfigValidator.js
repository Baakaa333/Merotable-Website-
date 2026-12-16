/**
 * Sanitizes public marketing and contact metadata updated from WebsitePanel.
 */
const stripTags = (str) => String(str || '').replace(/<[^>]*>/g, '').trim();

export const sanitizeSiteConfigUpdate = (input = {}) => {
  const heroHeadline = stripTags(input.heroHeadline).slice(0, 140);
  const heroSubheadline = stripTags(input.heroSubheadline).slice(0, 320);
  const supportEmail = stripTags(input.supportEmail).toLowerCase().slice(0, 120);
  const supportPhone = stripTags(input.supportPhone).slice(0, 40);
  const whatsappNumber = stripTags(input.whatsappNumber).replace(/[^\d+]/g, '').slice(0, 20);

  return {
    ...(heroHeadline ? { heroHeadline } : {}),
    ...(heroSubheadline ? { heroSubheadline } : {}),
    ...(supportEmail ? { supportEmail } : {}),
    ...(supportPhone ? { supportPhone } : {}),
    ...(whatsappNumber ? { whatsappNumber } : {}),
  };
};