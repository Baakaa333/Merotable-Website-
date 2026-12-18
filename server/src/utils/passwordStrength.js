/**
 * Validates staff and admin account passwords before bcrypt hashing.
 */
export const evaluatePasswordStrength = (password = '') => {
  if (typeof password !== 'string' || password.length < 8) {
    return { strong: false, reason: 'Password must be at least 8 characters long.' };
  }
  if (!/[A-Za-z]/.test(password) || !/\d/.test(password)) {
    return { strong: false, reason: 'Password must include at least one letter and one number.' };
  }
  return { strong: true };
};