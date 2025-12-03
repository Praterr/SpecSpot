// src/utils/wishlistHelper.js
// Helper functions for wishlist operations

const API_URL = 'http://localhost:5000/api';

/**
 * Add laptop to wishlist
 */
export const addToWishlist = async (laptop) => {
  try {
    const response = await fetch(`${API_URL}/wishlist`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(laptop)
    });
    
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error adding to wishlist:', error);
    return { success: false, message: 'Failed to add to wishlist' };
  }
};

/**
 * Remove laptop from wishlist
 */
export const removeFromWishlist = async (laptopId) => {
  try {
    const response = await fetch(`${API_URL}/wishlist/${laptopId}`, {
      method: 'DELETE'
    });
    
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error removing from wishlist:', error);
    return { success: false, message: 'Failed to remove from wishlist' };
  }
};

/**
 * Check if laptop is in wishlist
 */
export const isInWishlist = async (laptopId) => {
  try {
    const response = await fetch(`${API_URL}/wishlist`);
    const data = await response.json();
    
    if (data.success) {
      return data.data.some(item => item.id === laptopId);
    }
    return false;
  } catch (error) {
    console.error('Error checking wishlist:', error);
    return false;
  }
};

/**
 * Get wishlist count
 */
export const getWishlistCount = async () => {
  try {
    const response = await fetch(`${API_URL}/wishlist`);
    const data = await response.json();
    
    if (data.success) {
      return data.data.length;
    }
    return 0;
  } catch (error) {
    console.error('Error getting wishlist count:', error);
    return 0;
  }
};
/**
 * Get full wishlist
 */
export const getWishlist = async () => {
  try {
    const response = await fetch(`${API_URL}/wishlist`);
    const data = await response.json();

    if (data.success) {
      return { success: true, data: data.data };
    }
    return { success: false, data: [] };
  } catch (error) {
    console.error('Error fetching wishlist:', error);
    return { success: false, data: [] };
  }
};