/**
 * Validates uploaded data-URI or MIME metadata for menu item photos.
 */
export const ALLOWED_IMAGE_MIMES = Object.freeze([
  'image/jpeg',
  'image/png',
  'image/webp',
]);

export const MAX_IMAGE_BYTES = 2 * 1024 * 1024; // 2 MB

export const validateImageDataUri = (dataUri, maxBytes = MAX_IMAGE_BYTES) => {
  if (typeof dataUri !== 'string' || !dataUri.startsWith('data:')) {
    return { valid: false, reason: 'Invalid image data URI prefix.' };
  }
  const match = /^data:([a-z0-9/+.-]+);base64,([A-Za-z0-9+/=\s]+)$/i.exec(dataUri);
  if (!match) {
    return { valid: false, reason: 'Malformed base64 image payload.' };
  }
  const mime = match[1].toLowerCase();
  if (!ALLOWED_IMAGE_MIMES.includes(mime)) {
    return { valid: false, reason: `Unsupported image MIME type: ${mime}` };
  }
  const cleanBase64 = match[2].replace(/\s+/g, '');
  const approxBytes = Math.floor((cleanBase64.length * 3) / 4);
  if (approxBytes > maxBytes) {
    return { valid: false, reason: 'Image exceeds maximum allowed size.' };
  }
  return { valid: true, mime, bytes: approxBytes };
};