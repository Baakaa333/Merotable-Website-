/**
 * Operational PIN validation rules for Start Day / End Day restaurant controls.
 */
const PIN_REGEX = /^\d{4,6}$/;
const TRIVIAL_PINS = new Set(['0000', '1111', '1234', '000000', '123456']);

export const isValidOperationalPin = (pin) => {
  if (typeof pin !== 'string') return false;
  return PIN_REGEX.test(pin.trim());
};

export const isWeakOperationalPin = (pin) => {
  if (!isValidOperationalPin(pin)) return true;
  const trimmed = pin.trim();
  if (TRIVIAL_PINS.has(trimmed)) return true;
  return /^(\d)\1+$/.test(trimmed);
};