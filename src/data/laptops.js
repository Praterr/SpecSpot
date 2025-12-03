// src/data/laptops.js
// This file now imports from the API service instead of hardcoded data

import { fetchAllLaptops, fetchCategories, fetchBrands } from '../services/api';

// Export as async functions that fetch from API
export const getLaptopsData = async () => {
  const response = await fetchAllLaptops();
  return response.success ? response.data : [];
};

export const getCategories = async () => {
  const response = await fetchCategories();
  return response.success ? response.data : ["All"];
};

export const getBrands = async () => {
  const response = await fetchBrands();
  return response.success ? response.data : ["All"];
};

// For backward compatibility - export empty arrays that will be populated
export let laptopsData = [];
export let categories = [];
export let brands = [];

// Initialize data on module load
(async () => {
  try {
    console.log('📡 Initializing data from API...');
    
    const [laptopsResponse, categoriesResponse, brandsResponse] = await Promise.all([
      fetchAllLaptops(),
      fetchCategories(),
      fetchBrands()
    ]);
    
    if (laptopsResponse.success) {
      laptopsData = laptopsResponse.data;
      console.log('✅ Loaded', laptopsData.length, 'laptops from API');
    }
    
    if (categoriesResponse.success) {
      categories = categoriesResponse.data;
      console.log('✅ Loaded', categories.length, 'categories');
    }
    
    if (brandsResponse.success) {
      brands = brandsResponse.data;
      console.log('✅ Loaded', brands.length, 'brands');
    }
    
  } catch (error) {
    console.error('❌ Error loading data:', error);
  }
})();