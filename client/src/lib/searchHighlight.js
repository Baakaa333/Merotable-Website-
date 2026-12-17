/**
 * Splits a dish title into matched and unmatched segments without dangerouslySetInnerHTML.
 */
export const splitHighlightSegments = (text = '', query = '') => {
  const source = String(text || '');
  const needle = String(query || '').trim();
  if (!needle || !source) {
    return [{ text: source, match: false }];
  }

  const escaped = needle.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const regex = new RegExp(`(${escaped})`, 'ig');
  return source
    .split(regex)
    .filter((part) => part.length > 0)
    .map((part) => ({
      text: part,
      match: part.toLowerCase() === needle.toLowerCase(),
    }));
};