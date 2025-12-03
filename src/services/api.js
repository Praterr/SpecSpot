// src/services/api.js
// Mock API service that simulates real API calls

import { calculateLaptopScore } from '../utils/scoringAlgorithm';

// Simulated database (in real app, this would be on server)
const laptopsDatabase = [
  {
    id: 1,
    name: "MacBook Air M3",
    brand: "Apple",
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500&h=400&fit=crop",
    price: 91217,
    processor: "Apple M3 (8-core CPU)",
    gpu: "Apple M3 GPU (10-core)",
    ram: 8,
    storage: 256,
    storageType: "SSD",
    display: "13.6-inch Liquid Retina",
    resolution: "2560x1664",
    refreshRate: 60,
    battery: 18,
    weight: 1.24,
    ports: "2x Thunderbolt 4, MagSafe 3, 3.5mm jack",
    category: "Ultrabook",
    releaseYear: 2024
  },
  {
    id: 2,
    name: "Dell XPS 15",
    brand: "Dell",
    image: "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=500&h=400&fit=crop",
    price: 157617,
    processor: "Intel Core i7-13700H",
    gpu: "NVIDIA RTX 4050 (6GB)",
    ram: 16,
    storage: 512,
    storageType: "NVMe SSD",
    display: "15.6-inch OLED",
    resolution: "3456x2160",
    refreshRate: 60,
    battery: 12,
    weight: 1.96,
    ports: "2x Thunderbolt 4, USB-C, SD card, 3.5mm jack",
    category: "Productivity",
    releaseYear: 2024
  },
  {
    id: 3,
    name: "ASUS ROG Zephyrus G14",
    brand: "ASUS",
    image: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=500&h=400&fit=crop",
    price: 149417,
    processor: "AMD Ryzen 9 7940HS",
    gpu: "NVIDIA RTX 4060 (8GB)",
    ram: 16,
    storage: 1024,
    storageType: "NVMe SSD",
    display: "14-inch QHD+",
    resolution: "2560x1600",
    refreshRate: 165,
    battery: 10,
    weight: 1.65,
    ports: "2x USB-C, 2x USB-A, HDMI 2.1, 3.5mm jack",
    category: "Gaming",
    releaseYear: 2024
  },
  {
    id: 4,
    name: "Lenovo ThinkPad X1 Carbon",
    brand: "Lenovo",
    image: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=500&h=400&fit=crop",
    price: 91217,
    processor: "Intel Core i7-1365U",
    gpu: "Intel Iris Xe",
    ram: 16,
    storage: 512,
    storageType: "NVMe SSD",
    display: "14-inch WUXGA",
    resolution: "1920x1200",
    refreshRate: 60,
    battery: 15,
    weight: 1.12,
    ports: "2x Thunderbolt 4, 2x USB-A, HDMI, 3.5mm jack",
    category: "Business",
    releaseYear: 2024
  },
  {
    id: 5,
    name: "HP Spectre x360",
    brand: "HP",
    image: "https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?w=500&h=400&fit=crop",
    price: 136967,
    processor: "Intel Core i7-1355U",
    gpu: "Intel Iris Xe",
    ram: 16,
    storage: 512,
    storageType: "NVMe SSD",
    display: "13.5-inch OLED",
    resolution: "3000x2000",
    refreshRate: 60,
    battery: 14,
    weight: 1.35,
    ports: "2x Thunderbolt 4, USB-A, 3.5mm jack, microSD",
    category: "2-in-1",
    releaseYear: 2024
  },
  {
    id: 6,
    name: "MSI Stealth 17 Studio",
    brand: "MSI",
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500&h=400&fit=crop",
    price: 232317,
    processor: "Intel Core i9-13900H",
    gpu: "NVIDIA RTX 4080 (12GB)",
    ram: 32,
    storage: 2048,
    storageType: "NVMe SSD",
    display: "17.3-inch QHD",
    resolution: "2560x1440",
    refreshRate: 240,
    battery: 7,
    weight: 2.8,
    ports: "3x USB-C, USB-A, HDMI 2.1, Mini DP, SD card, Ethernet",
    category: "Gaming",
    releaseYear: 2024
  },
  {
    id: 7,
    name: "Acer Swift 3",
    brand: "Acer",
    image: "https://images.unsplash.com/photo-1484788984921-03950022c9ef?w=500&h=400&fit=crop",
    price: 58017,
    processor: "AMD Ryzen 7 5700U",
    gpu: "AMD Radeon Graphics",
    ram: 8,
    storage: 512,
    storageType: "NVMe SSD",
    display: "14-inch FHD",
    resolution: "1920x1080",
    refreshRate: 60,
    battery: 13,
    weight: 1.25,
    ports: "USB-C, 2x USB-A, HDMI, 3.5mm jack",
    category: "Budget",
    releaseYear: 2023
  },
  {
    id: 8,
    name: "Razer Blade 15",
    brand: "Razer",
    image: "https://images.unsplash.com/photo-1587202372775-e229f172b9d7?w=500&h=400&fit=crop",
    price: 207417,
    processor: "Intel Core i7-13800H",
    gpu: "NVIDIA RTX 4070 (8GB)",
    ram: 16,
    storage: 1024,
    storageType: "NVMe SSD",
    display: "15.6-inch QHD",
    resolution: "2560x1440",
    refreshRate: 240,
    battery: 8,
    weight: 2.01,
    ports: "Thunderbolt 4, 3x USB-A, HDMI 2.1, Ethernet, SD card",
    category: "Gaming",
    releaseYear: 2024
  },
  {
    id: 9,
    name: "Microsoft Surface Laptop 5",
    brand: "Microsoft",
    image: "https://m.media-amazon.com/images/I/51U4evgpYmL.jpg",
    price: 107817,
    processor: "Intel Core i5-1245U",
    gpu: "Intel Iris Xe",
    ram: 8,
    storage: 256,
    storageType: "NVMe SSD",
    display: "13.5-inch PixelSense",
    resolution: "2256x1504",
    refreshRate: 60,
    battery: 17,
    weight: 1.27,
    ports: "USB-C, USB-A, Surface Connect, 3.5mm jack",
    category: "Ultrabook",
    releaseYear: 2023
  },
  {
    id: 10,
    name: "LG Gram 17",
    brand: "LG",
    image: "https://images.unsplash.com/photo-1611078489935-0cb964de46d6?w=500&h=400&fit=crop",
    price: 149417,
    processor: "Intel Core i7-1360P",
    gpu: "Intel Iris Xe",
    ram: 16,
    storage: 1024,
    storageType: "NVMe SSD",
    display: "17-inch WQXGA",
    resolution: "2560x1600",
    refreshRate: 60,
    battery: 19,
    weight: 1.35,
    ports: "2x Thunderbolt 4, 2x USB-A, HDMI, microSD, 3.5mm jack",
    category: "Productivity",
    releaseYear: 2024
  },
  {
    id: 11,
    name: "Alienware m18",
    brand: "Dell",
    image: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=500&h=400&fit=crop",
    price: 273717,
    processor: "Intel Core i9-13980HX",
    gpu: "NVIDIA RTX 4090 (16GB)",
    ram: 32,
    storage: 2048,
    storageType: "NVMe SSD",
    display: "18-inch FHD+",
    resolution: "1920x1200",
    refreshRate: 480,
    battery: 6,
    weight: 3.64,
    ports: "Thunderbolt 4, 3x USB-A, HDMI 2.1, Mini DP, Ethernet, SD card",
    category: "Gaming",
    releaseYear: 2024
  },
  {
    id: 12,
    name: "ASUS ZenBook 14",
    brand: "ASUS",
    image: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=500&h=400&fit=crop",
    price: 74617,
    processor: "Intel Core i5-1240P",
    gpu: "Intel Iris Xe",
    ram: 8,
    storage: 512,
    storageType: "NVMe SSD",
    display: "14-inch FHD",
    resolution: "1920x1080",
    refreshRate: 60,
    battery: 16,
    weight: 1.39,
    ports: "USB-C, 2x USB-A, HDMI, microSD, 3.5mm jack",
    category: "Budget",
    releaseYear: 2023
  },
  {
    id: 13,
    name: "MacBook Pro 16 M3 Max",
    brand: "Apple",
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500&h=400&fit=crop",
    price: 290417,
    processor: "Apple M3 Max (16-core CPU)",
    gpu: "Apple M3 Max GPU (40-core)",
    ram: 48,
    storage: 1024,
    storageType: "SSD",
    display: "16.2-inch Liquid Retina XDR",
    resolution: "3456x2234",
    refreshRate: 120,
    battery: 22,
    weight: 2.16,
    ports: "3x Thunderbolt 4, HDMI, SD card, MagSafe 3, 3.5mm jack",
    category: "Workstation",
    releaseYear: 2024
  },
  {
    id: 14,
    name: "Lenovo Legion Pro 7i",
    brand: "Lenovo",
    image: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=500&h=400&fit=crop",
    price: 199317,
    processor: "Intel Core i9-13900HX",
    gpu: "NVIDIA RTX 4080 (12GB)",
    ram: 32,
    storage: 1024,
    storageType: "NVMe SSD",
    display: "16-inch WQXGA",
    resolution: "2560x1600",
    refreshRate: 240,
    battery: 9,
    weight: 2.5,
    ports: "Thunderbolt 4, 3x USB-A, HDMI 2.1, Ethernet, SD card",
    category: "Gaming",
    releaseYear: 2024
  },
  {
    id: 15,
    name: "HP Envy 13",
    brand: "HP",
    image: "https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?w=500&h=400&fit=crop",
    price: 78767,
    processor: "Intel Core i7-1255U",
    gpu: "Intel Iris Xe",
    ram: 16,
    storage: 512,
    storageType: "NVMe SSD",
    display: "13.3-inch FHD",
    resolution: "1920x1080",
    refreshRate: 60,
    battery: 14,
    weight: 1.3,
    ports: "2x Thunderbolt 4, USB-A, 3.5mm jack",
    category: "Ultrabook",
    releaseYear: 2023
  },
  {
    id: 16,
    name: "Gigabyte Aero 16",
    brand: "Gigabyte",
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500&h=400&fit=crop",
    price: 182517,
    processor: "Intel Core i9-13900H",
    gpu: "NVIDIA RTX 4070 (8GB)",
    ram: 32,
    storage: 1024,
    storageType: "NVMe SSD",
    display: "16-inch 4K OLED",
    resolution: "3840x2400",
    refreshRate: 60,
    battery: 8,
    weight: 2.29,
    ports: "Thunderbolt 4, 3x USB-A, HDMI 2.1, Ethernet, SD card",
    category: "Creator",
    releaseYear: 2024
  },
  {
    id: 17,
    name: "Framework Laptop 13",
    brand: "Framework",
    image: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=500&h=400&fit=crop",
    price: 87067,
    processor: "Intel Core i5-1340P",
    gpu: "Intel Iris Xe",
    ram: 16,
    storage: 512,
    storageType: "NVMe SSD",
    display: "13.5-inch",
    resolution: "2256x1504",
    refreshRate: 60,
    battery: 12,
    weight: 1.3,
    ports: "4x Modular USB-C/USB-A/HDMI/DP/Ethernet (swappable)",
    category: "Ultrabook",
    releaseYear: 2024
  },
  {
    id: 18,
    name: "Acer Predator Helios 16",
    brand: "Acer",
    image: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=500&h=400&fit=crop",
    price: 165917,
    processor: "Intel Core i7-13700HX",
    gpu: "NVIDIA RTX 4070 (8GB)",
    ram: 16,
    storage: 1024,
    storageType: "NVMe SSD",
    display: "16-inch WQXGA",
    resolution: "2560x1600",
    refreshRate: 240,
    battery: 7,
    weight: 2.6,
    ports: "Thunderbolt 4, 2x USB-A, HDMI 2.1, Ethernet, 3.5mm jack",
    category: "Gaming",
    releaseYear: 2024
  },
  {
    id: 19,
    name: "Samsung Galaxy Book3 Pro",
    brand: "Samsung",
    image: "https://images.unsplash.com/photo-1611078489935-0cb964de46d6?w=500&h=400&fit=crop",
    price: 116117,
    processor: "Intel Core i7-1360P",
    gpu: "Intel Iris Xe",
    ram: 16,
    storage: 512,
    storageType: "NVMe SSD",
    display: "16-inch AMOLED",
    resolution: "2880x1800",
    refreshRate: 120,
    battery: 14,
    weight: 1.55,
    ports: "Thunderbolt 4, 2x USB-C, HDMI, microSD, 3.5mm jack",
    category: "Productivity",
    releaseYear: 2024
  },
  {
    id: 20,
    name: "ASUS TUF Gaming A15",
    brand: "ASUS",
    image: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=500&h=400&fit=crop",
    price: 99617,
    processor: "AMD Ryzen 7 7735HS",
    gpu: "NVIDIA RTX 4060 (8GB)",
    ram: 16,
    storage: 512,
    storageType: "NVMe SSD",
    display: "15.6-inch FHD",
    resolution: "1920x1080",
    refreshRate: 144,
    battery: 9,
    weight: 2.2,
    ports: "USB-C, 3x USB-A, HDMI 2.1, Ethernet, 3.5mm jack",
    category: "Gaming",
    releaseYear: 2024
  }
];

// Simulate network delay
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

// API Methods

/**
 * Fetch all laptops with calculated scores
 * Simulates: GET /api/laptops
 */
export const fetchAllLaptops = async () => {
  console.log('🔄 API Call: Fetching all laptops...');
  await delay(500); // Simulate network delay
  
  const laptopsWithScores = laptopsDatabase.map(laptop => ({
    ...laptop,
    score: calculateLaptopScore(laptop)
  }));
  
  console.log('✅ API Response: Fetched', laptopsWithScores.length, 'laptops');
  return {
    success: true,
    data: laptopsWithScores,
    timestamp: new Date().toISOString()
  };
};

/**
 * Fetch single laptop by ID
 * Simulates: GET /api/laptops/:id
 */
export const fetchLaptopById = async (id) => {
  console.log(`🔄 API Call: Fetching laptop ID ${id}...`);
  await delay(300);
  
  const laptop = laptopsDatabase.find(l => l.id === parseInt(id));
  
  if (!laptop) {
    console.log('❌ API Error: Laptop not found');
    return {
      success: false,
      error: 'Laptop not found'
    };
  }
  
  const laptopWithScore = {
    ...laptop,
    score: calculateLaptopScore(laptop)
  };
  
  console.log('✅ API Response: Fetched', laptop.name);
  return {
    success: true,
    data: laptopWithScore,
    timestamp: new Date().toISOString()
  };
};

/**
 * Fetch laptops by category
 * Simulates: GET /api/laptops/category/:category
 */
export const fetchLaptopsByCategory = async (category) => {
  console.log(`🔄 API Call: Fetching ${category} laptops...`);
  await delay(400);
  
  const filtered = laptopsDatabase
    .filter(l => category === 'All' || l.category === category)
    .map(laptop => ({
      ...laptop,
      score: calculateLaptopScore(laptop)
    }));
  
  console.log('✅ API Response: Fetched', filtered.length, 'laptops');
  return {
    success: true,
    data: filtered,
    count: filtered.length,
    timestamp: new Date().toISOString()
  };
};

/**
 * Fetch laptops by brand
 * Simulates: GET /api/laptops/brand/:brand
 */
export const fetchLaptopsByBrand = async (brand) => {
  console.log(`🔄 API Call: Fetching ${brand} laptops...`);
  await delay(400);
  
  const filtered = laptopsDatabase
    .filter(l => brand === 'All' || l.brand === brand)
    .map(laptop => ({
      ...laptop,
      score: calculateLaptopScore(laptop)
    }));
  
  console.log('✅ API Response: Fetched', filtered.length, 'laptops');
  return {
    success: true,
    data: filtered,
    count: filtered.length,
    timestamp: new Date().toISOString()
  };
};

/**
 * Search laptops
 * Simulates: GET /api/laptops/search?q=query
 */
export const searchLaptops = async (query) => {
  console.log(`🔄 API Call: Searching for "${query}"...`);
  await delay(600);
  
  const lowerQuery = query.toLowerCase();
  const results = laptopsDatabase
    .filter(l => 
      l.name.toLowerCase().includes(lowerQuery) ||
      l.brand.toLowerCase().includes(lowerQuery) ||
      l.processor.toLowerCase().includes(lowerQuery) ||
      l.category.toLowerCase().includes(lowerQuery)
    )
    .map(laptop => ({
      ...laptop,
      score: calculateLaptopScore(laptop)
    }));
  
  console.log('✅ API Response: Found', results.length, 'results');
  return {
    success: true,
    data: results,
    query: query,
    count: results.length,
    timestamp: new Date().toISOString()
  };
};

/**
 * Get categories list
 * Simulates: GET /api/categories
 */
export const fetchCategories = async () => {
  console.log('🔄 API Call: Fetching categories...');
  await delay(200);
  
  const categories = ["All", "Gaming", "Ultrabook", "Business", "Productivity", "2-in-1", "Budget", "Workstation", "Creator"];
  
  console.log('✅ API Response: Fetched', categories.length, 'categories');
  return {
    success: true,
    data: categories,
    timestamp: new Date().toISOString()
  };
};

/**
 * Get brands list
 * Simulates: GET /api/brands
 */
export const fetchBrands = async () => {
  console.log('🔄 API Call: Fetching brands...');
  await delay(200);
  
  const brands = ["All", "Apple", "Dell", "ASUS", "Lenovo", "HP", "MSI", "Acer", "Razer", "Microsoft", "LG", "Gigabyte", "Framework", "Samsung"];
  
  console.log('✅ API Response: Fetched', brands.length, 'brands');
  return {
    success: true,
    data: brands,
    timestamp: new Date().toISOString()
  };
};