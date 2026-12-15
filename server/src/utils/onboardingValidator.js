const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^[+\d][\d\s()-]{6,19}$/;

export const validateOnboardingLead = (payload = {}) => {
  const restaurantName = String(payload.restaurantName || '').trim();
  const contactName = String(payload.contactName || '').trim();
  const email = String(payload.email || '').trim();
  const phone = String(payload.phone || '').trim();

  if (restaurantName.length < 2 || restaurantName.length > 100) {
    return { ok: false, error: 'Restaurant name must be 2 to 100 characters.' };
  }
  if (contactName.length < 2 || contactName.length > 80) {
    return { ok: false, error: 'Contact name must be 2 to 80 characters.' };
  }
  if (!EMAIL_REGEX.test(email)) {
    return { ok: false, error: 'A valid contact email address is required.' };
  }
  if (!PHONE_REGEX.test(phone)) {
    return { ok: false, error: 'A valid phone number is required.' };
  }
  return {
    ok: true,
    sanitized: { restaurantName, contactName, email: email.toLowerCase(), phone },
  };
};