/**
 * Filters restaurant menu items by category, search keyword, and availability.
 */
export const filterDinerMenu = (
  items = [],
  { query = '', category = 'ALL', hideSoldOut = false, vegOnly = false } = {}
) => {
  const needle = String(query || '').trim().toLowerCase();
  const cat = String(category || 'ALL').trim().toLowerCase();

  return items.filter((item) => {
    if (hideSoldOut && item?.available === false) return false;
    if (vegOnly && !item?.isVeg) return false;
    if (cat !== 'all' && String(item?.category || '').trim().toLowerCase() !== cat) {
      return false;
    }
    if (needle) {
      const name = String(item?.name || '').toLowerCase();
      const desc = String(item?.description || '').toLowerCase();
      if (!name.includes(needle) && !desc.includes(needle)) return false;
    }
    return true;
  });
};