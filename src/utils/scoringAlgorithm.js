// src/utils/scoringAlgorithm.js

/**
 * Calculate laptop score based on specifications
 * Score is out of 100 (before budget penalty)
 */

export const calculateLaptopScore = (laptop, userBudget = null) => {
  let score = 0;

  // 1. PERFORMANCE (40)
  const performanceScore = calculatePerformanceScore(laptop);
  score += performanceScore * 0.4;

  // 2. VALUE FOR MONEY (20)
  const valueScore = calculateValueScore(laptop);
  score += valueScore * 0.2;

  // 3. BATTERY LIFE (15)
  const batteryScore = calculateBatteryScore(laptop);
  score += batteryScore * 0.15;

  // 4. PORTABILITY (15)
  const portabilityScore = calculatePortabilityScore(laptop);
  score += portabilityScore * 0.15;

  // 5. DISPLAY (10)
  const displayScore = calculateDisplayScore(laptop);
  score += displayScore * 0.1;

  const baseScore = Math.round(score);

  // 🚀 NEW — Apply budget awareness
  return applyBudgetPenalty(baseScore, laptop, userBudget);
};

// =========================================================
//  PERFORMANCE SCORING ENGINE
// =========================================================
const calculatePerformanceScore = (laptop) => {
  let score = 0;

  const cpuScore = getCPUScore(laptop.processor);
  score += cpuScore * 0.4;

  const gpuScore = getGPUScore(laptop.gpu);
  score += gpuScore * 0.3;

  const ramScore = (laptop.ram / 64) * 100;
  score += Math.min(ramScore, 100) * 0.2;

  const storageScore = (laptop.storage / 2048) * 100;
  score += Math.min(storageScore, 100) * 0.1;

  return Math.min(score, 100);
};

const getCPUScore = (processor) => {
  const proc = processor.toLowerCase();

  // Apple Silicon
  if (proc.includes('m3 max')) return 100;
  if (proc.includes('m3 pro')) return 95;
  if (proc.includes('m3')) return 92;
  if (proc.includes('m2 max')) return 95;
  if (proc.includes('m2 pro')) return 90;
  if (proc.includes('m2')) return 87;
  if (proc.includes('m1')) return 85;

  // Intel
  if (proc.includes('i9-13') || proc.includes('i9-14')) return 95;
  if (proc.includes('i9-12')) return 90;
  if (proc.includes('i7-13') || proc.includes('i7-14')) return 88;
  if (proc.includes('i7-12')) return 85;
  if (proc.includes('i7-11')) return 80;
  if (proc.includes('i5-13') || proc.includes('i5-14')) return 82;
  if (proc.includes('i5-12')) return 78;
  if (proc.includes('i5-11')) return 75;

  // Ryzen
  if (proc.includes('ryzen 9 7') || proc.includes('ryzen 9 8')) return 94;
  if (proc.includes('ryzen 9 6')) return 90;
  if (proc.includes('ryzen 7 7') || proc.includes('ryzen 7 8')) return 88;
  if (proc.includes('ryzen 7 6')) return 85;
  if (proc.includes('ryzen 7 5')) return 80;
  if (proc.includes('ryzen 5 7')) return 82;
  if (proc.includes('ryzen 5 6')) return 78;
  if (proc.includes('ryzen 5 5')) return 75;

  return 70;
};

const getGPUScore = (gpu) => {
  const gpuLower = gpu.toLowerCase();

  // NVIDIA RTX
  if (gpuLower.includes('rtx 4090')) return 100;
  if (gpuLower.includes('rtx 4080')) return 95;
  if (gpuLower.includes('rtx 4070')) return 90;
  if (gpuLower.includes('rtx 4060')) return 85;
  if (gpuLower.includes('rtx 4050')) return 80;
  if (gpuLower.includes('rtx 3080')) return 88;
  if (gpuLower.includes('rtx 3070')) return 83;
  if (gpuLower.includes('rtx 3060')) return 78;
  if (gpuLower.includes('rtx 3050')) return 73;

  // Apple GPU
  if (gpuLower.includes('m3 max') && gpuLower.includes('40')) return 98;
  if (gpuLower.includes('m3 max')) return 95;
  if (gpuLower.includes('m3 pro')) return 90;
  if (gpuLower.includes('m3')) return 85;
  if (gpuLower.includes('m2')) return 82;
  if (gpuLower.includes('m1')) return 78;

  // Integrated
  if (gpuLower.includes('iris xe')) return 65;
  if (gpuLower.includes('radeon')) return 68;

  return 60;
};

// =========================================================
//  VALUE, BATTERY, PORTABILITY, DISPLAY
// =========================================================
const calculateValueScore = (laptop) => {
  const priceScore = Math.max(0, 100 - (laptop.price / 50));
  const specsQuality = (laptop.ram / 32) * 50 + (laptop.storage / 1024) * 50;
  return Math.min(100, (priceScore * 0.6) + (specsQuality * 0.4));
};

const calculateBatteryScore = (laptop) => {
  const h = laptop.battery;
  if (h >= 20) return 100;
  if (h >= 15) return 90;
  if (h >= 12) return 80;
  if (h >= 10) return 70;
  if (h >= 8) return 60;
  if (h >= 6) return 50;
  return 40;
};

const calculatePortabilityScore = (laptop) => {
  const w = laptop.weight;
  if (w <= 1.2) return 100;
  if (w <= 1.5) return 90;
  if (w <= 1.8) return 80;
  if (w <= 2.0) return 70;
  if (w <= 2.5) return 60;
  if (w <= 3.0) return 50;
  return 40;
};

const calculateDisplayScore = (laptop) => {
  let score = 0;

  const resolution = laptop.resolution || '1920x1080';
  if (resolution.includes('3840') || resolution.includes('4K')) score += 50;
  else if (resolution.includes('3456') || resolution.includes('3000')) score += 45;
  else if (resolution.includes('2560')) score += 40;
  else if (resolution.includes('1920')) score += 30;
  else score += 20;

  const refresh = laptop.refreshRate;
  if (refresh >= 240) score += 30;
  else if (refresh >= 165) score += 25;
  else if (refresh >= 120) score += 20;
  else if (refresh >= 90) score += 15;
  else score += 10;

  const panel = laptop.display.toLowerCase();
  if (panel.includes('oled')) score += 20;
  else if (panel.includes('retina') || panel.includes('ips')) score += 15;
  else score += 10;

  return Math.min(score, 100);
};

// =========================================================
//  🚀 NEW — Budget Penalty System
// =========================================================
export const applyBudgetPenalty = (score, laptop, userBudget) => {
  if (!userBudget || laptop.price <= userBudget) return score;

  const penaltyFactor = 0.6; // tweak sensitivity
  const overRatio = (laptop.price - userBudget) / userBudget;
  const penalty = overRatio * 100 * penaltyFactor;

  return Math.max(0, Math.round(score - penalty));
};

// UI Helpers
export const getScoreLabel = (score) => {
  if (score >= 90) return 'Excellent';
  if (score >= 80) return 'Great';
  if (score >= 70) return 'Good';
  if (score >= 60) return 'Fair';
  return 'Average';
};

export const getScoreColor = (score) => {
  if (score >= 90) return '#16a34a';
  if (score >= 80) return '#2563eb';
  if (score >= 70) return '#f59e0b';
  if (score >= 60) return '#f97316';
  return '#6b7280';
};

export const getScoreBreakdown = (laptop, budget=null) => ({
  performance: Math.round(calculatePerformanceScore(laptop)),
  value: Math.round(calculateValueScore(laptop)),
  battery: Math.round(calculateBatteryScore(laptop)),
  portability: Math.round(calculatePortabilityScore(laptop)),
  display: Math.round(calculateDisplayScore(laptop)),
  overall: calculateLaptopScore(laptop, budget)
});
