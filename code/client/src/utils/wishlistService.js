// Utility helper to manage saved properties (Wishlist) in localStorage

const WISHLIST_KEY = 'zillow_saved_homes';
const WISHLIST_EVENT = 'zillow_wishlist_updated';

/**
 * Get all saved homes from localStorage
 * @returns {Array} Array of saved property objects
 */
export const getSavedHomes = () => {
  try {
    const data = localStorage.getItem(WISHLIST_KEY);
    return data ? JSON.parse(data) : [];
  } catch (err) {
    console.error('Error reading saved homes from localStorage:', err);
    return [];
  }
};

/**
 * Check if a property is in saved homes list
 * @param {string|number} propertyId 
 * @returns {boolean}
 */
export const isHomeSaved = (propertyId) => {
  if (!propertyId) return false;
  const saved = getSavedHomes();
  return saved.some(item => String(item.id || item._id) === String(propertyId));
};

/**
 * Toggle property in saved homes list (Add if missing, Remove if present)
 * @param {Object} property 
 * @returns {boolean} returns new isSaved status
 */
export const toggleSavedHome = (property) => {
  if (!property) return false;
  
  const saved = getSavedHomes();
  const propId = String(property.id || property._id);
  const existingIndex = saved.findIndex(item => String(item.id || item._id) === propId);

  let updatedList;
  let newStatus;

  if (existingIndex > -1) {
    // Remove from saved list
    updatedList = saved.filter(item => String(item.id || item._id) !== propId);
    newStatus = false;
  } else {
    // Add to saved list with timestamp
    const normalizedProperty = {
      id: propId,
      _id: propId,
      price: property.price || property.numericPrice || 0,
      beds: property.beds || property.bedrooms || 0,
      baths: property.baths || property.bathrooms || 0,
      sqft: property.sqft || 0,
      address: property.address || property.location || property.title || '',
      image: property.image || (property.images && property.images[0]) || 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=600&q=80',
      status: (property.status || property.listingStatus || 'SAVED').toUpperCase(),
      broker: property.broker || property.agent?.name || 'ZILLOW PREMIER NETWORK',
      savedAt: new Date().toISOString()
    };
    updatedList = [normalizedProperty, ...saved];
    newStatus = true;
  }

  try {
    localStorage.setItem(WISHLIST_KEY, JSON.stringify(updatedList));
    // Dispatch custom event so Navbar, PropertyCard, and Saved page update immediately
    window.dispatchEvent(new CustomEvent(WISHLIST_EVENT, { detail: { list: updatedList, propertyId: propId, isSaved: newStatus } }));
  } catch (err) {
    console.error('Error writing saved homes to localStorage:', err);
  }

  return newStatus;
};

/**
 * Subscribe to wishlist changes
 * @param {Function} callback 
 * @returns {Function} unsubscribe function
 */
export const subscribeWishlist = (callback) => {
  const handler = (e) => callback(e.detail ? e.detail.list : getSavedHomes());
  window.addEventListener(WISHLIST_EVENT, handler);
  // Also listen for storage event (across tabs)
  window.addEventListener('storage', handler);

  return () => {
    window.removeEventListener(WISHLIST_EVENT, handler);
    window.removeEventListener('storage', handler);
  };
};
