import { Karat, GoldPrice, PortfolioItem, OpportunityIndexData, RegionalGoldPrice } from '../types';

// Mock gold prices for Dubai (AED per gram) - Updated 2026/03/24
export const MOCK_GOLD_PRICES: GoldPrice[] = [
  { karat: '24', price: 519.82, change: 1.2 },
  { karat: '22', price: 476.51, change: 1.1 },
  { karat: '21', price: 454.85, change: 0.8 },
  { karat: '18', price: 389.87, change: 0.5 },
  { karat: '14', price: 303.23, change: 0.4 },
];

export const MOCK_GOLD_UNITS = {
  ounceSell: 16168.30,
  ounceBuy: 16171.97,
};

export const MOCK_GOLD_BARS = [
  { name: '1g', aed: 571.81, usd: 155.81 },
  { name: '2.5g', aed: 1364.54, usd: 371.81 },
  { name: '5g', aed: 2703.09, usd: 736.54 },
  { name: '10g', aed: 5343.79, usd: 1456.07 },
  { name: '20g', aed: 10614.81, usd: 2892.32 },
  { name: '50g', aed: 26355.08, usd: 7181.22 },
  { name: '100g', aed: 52606.19, usd: 14334.11 },
  { name: '1kg', aed: 523462.81, usd: 142632.92 },
  { name: '0.5kg', aed: 262199.25, usd: 71443.94 },
  { name: 'Tola', aed: 6232.89, usd: 1698.34 },
  { name: 'Ounce', aed: 16459.32, usd: 4484.83 },
  { name: 'Half Ounce', aed: 8270.08, usd: 2253.43 },
  { name: 'Ounce (Aouqia)', aed: 15789.53, usd: 4302.32 },
];

export const MOCK_GOLD_COINS = [
  { name: 'جنيه ذهب 8ج عيار 21', nameEn: 'Gold Sovereign 8g 21K', aed: 4366.52, usd: 1189.79 },
  { name: 'جنيه ذهب 8ج عيار 22', nameEn: 'Gold Sovereign 8g 22K', aed: 4574.45, usd: 1246.44 },
  { name: 'جنيه ذهب 8ج عيار 24', nameEn: 'Gold Sovereign 8g 24K', aed: 4990.31, usd: 1359.76 },
  { name: 'نصف جنيه ذهب 4ج عيار 21', nameEn: 'Half Sovereign 4g 21K', aed: 2183.26, usd: 594.89 },
  { name: 'ربع جنيه ذهب 2ج عيار 21', nameEn: 'Quarter Sovereign 2g 21K', aed: 1091.63, usd: 297.45 },
];

export const MOCK_SILVER_PRICE = 3.50; // AED per gram for 999 silver
export const SILVER_PURITY_925 = 0.925;

// Regional Gold Prices (24K per gram in local currency)
export const REGIONAL_GOLD_PRICES = [
  { country: 'السعودية', countryEn: 'Saudi Arabia', currency: 'SAR', price: 531.25, change: 1.1 },
  { country: 'الكويت', countryEn: 'Kuwait', currency: 'KWD', price: 43.85, change: 0.9 },
  { country: 'قطر', countryEn: 'Qatar', currency: 'QAR', price: 515.40, change: 1.2 },
  { country: 'عمان', countryEn: 'Oman', currency: 'OMR', price: 54.60, change: 0.8 },
  { country: 'البحرين', countryEn: 'Bahrain', currency: 'BHD', price: 53.45, change: 1.0 },
  { country: 'مصر', countryEn: 'Egypt', currency: 'EGP', price: 6850.00, change: 2.5 },
];

// Global Gold Prices
export const GLOBAL_GOLD_PRICES = [
  { name: 'أونصة الذهب', nameEn: 'Gold Ounce', currency: 'USD', price: 4402.15, change: 1.4 },
  { name: 'كيلو الذهب', nameEn: 'Gold Kilo', currency: 'USD', price: 141532.80, change: 1.3 },
  { name: 'جرام الذهب', nameEn: 'Gold Gram', currency: 'USD', price: 141.53, change: 1.4 },
];

export const PURITY: Record<Karat, number> = {
  '24': 1,
  '22': 0.916,
  '21': 0.875,
  '18': 0.75,
  '14': 0.583
};

export function getGoldPrice(karat: Karat): number {
  return MOCK_GOLD_PRICES.find(p => p.karat === karat)?.price || 0;
}

export function calculateTotalValue(portfolio: PortfolioItem[]): number {
  return portfolio.reduce((acc, item) => acc + (item.weight * getGoldPrice(item.karat)), 0);
}

export function calculateTotalWeight(portfolio: PortfolioItem[]): number {
  return portfolio.reduce((acc, item) => acc + item.weight, 0);
}

export function calculateTotalCost(portfolio: PortfolioItem[]): number {
  return portfolio.reduce((acc, item) => acc + (item.weight * item.purchasePrice), 0);
}

export function calculateProfit(portfolio: PortfolioItem[]): number {
  return calculateTotalValue(portfolio) - calculateTotalCost(portfolio);
}

export function calculateGoldValue(weight: number, karat: Karat): number {
  // New formula: Price = Weight * Gold Price (24K) * Purity
  const price24k = getGoldPrice('24');
  const purityValue = PURITY[karat];
  return weight * price24k * purityValue;
}

export function calculateSilverValue(weight: number, purity: number = 1): number {
  return weight * MOCK_SILVER_PRICE * purity;
}

export function calculateZakat(portfolio: PortfolioItem[]): { amount: number, totalWeight24k: number, isEligible: boolean } {
  const totalWeight24k = portfolio.reduce((acc, item) => {
    // Convert weight to 24k equivalent for Zakat calculation
    const purityValue = PURITY[item.karat];
    return acc + (item.weight * purityValue);
  }, 0);

  // Nisab is approximately 85g of 24k gold
  const isEligible = totalWeight24k >= 85;
  if (isEligible) {
    const totalValue = calculateTotalValue(portfolio);
    return { amount: totalValue * 0.025, totalWeight24k, isEligible }; // 2.5% Zakat
  }
  return { amount: 0, totalWeight24k, isEligible };
}

export function getGoldenOpportunityIndex(): OpportunityIndexData {
  // Mock logic for a detailed index (0-100)
  // In a real app, this would use technical analysis (RSI, Moving Averages, etc.)
  
  // Simulated factors (0-100)
  const priceFactor = 75 + (Math.random() * 10 - 5); // Current price vs 52-week low
  const volatilityFactor = 45 + (Math.random() * 20 - 10); // Market stability
  const trendFactor = 82 + (Math.random() * 10 - 5); // Short-term momentum
  const historicalFactor = 68 + (Math.random() * 15 - 7); // Historical seasonality (e.g., pre-Eid)
  
  // Weighted average
  const score = Math.round(
    (priceFactor * 0.4) + 
    (volatilityFactor * 0.2) + 
    (trendFactor * 0.2) + 
    (historicalFactor * 0.2)
  );
  
  let advice: 'buy' | 'sell' | 'monitor' = 'monitor';
  if (score >= 75) advice = 'buy';
  else if (score <= 40) advice = 'sell';
  
  return {
    score: Math.min(100, Math.max(0, score)),
    priceFactor: Math.min(100, Math.max(0, Math.round(priceFactor))),
    volatilityFactor: Math.min(100, Math.max(0, Math.round(volatilityFactor))),
    trendFactor: Math.min(100, Math.max(0, Math.round(trendFactor))),
    historicalFactor: Math.min(100, Math.max(0, Math.round(historicalFactor))),
    advice
  };
}

export function simulateFutureValue(amount: number, months: number, monthlyContribution: number = 0) {
  const monthlyRate = 0.005; // 0.5% average monthly growth for gold
  const savingsRate = 0.0016; // ~2% APY savings account
  
  const calculateValue = (rate: number) => {
    let total = amount;
    for (let i = 0; i < months; i++) {
      total = (total + monthlyContribution) * (1 + rate);
    }
    return total;
  };

  const realistic = calculateValue(monthlyRate);
  const optimistic = calculateValue(monthlyRate * 1.5);
  const conservative = calculateValue(monthlyRate * 0.5);
  const savings = calculateValue(savingsRate);

  return { optimistic, realistic, conservative, savings };
}

export function getSimulationData(amount: number, months: number, monthlyContribution: number = 0) {
  const data = [];
  const monthlyRate = 0.005;
  const savingsRate = 0.0016;
  
  const step = Math.max(1, Math.floor(months / 10));
  
  for (let i = 0; i <= months; i += step) {
    const calculateValueAt = (rate: number, m: number) => {
      let total = amount;
      for (let j = 0; j < m; j++) {
        total = (total + monthlyContribution) * (1 + rate);
      }
      return total;
    };

    data.push({
      month: i,
      optimistic: calculateValueAt(monthlyRate * 1.5, i),
      realistic: calculateValueAt(monthlyRate, i),
      conservative: calculateValueAt(monthlyRate * 0.5, i),
      savings: calculateValueAt(savingsRate, i),
    });
  }
  return data;
}

export function getHistoricalData(days: number = 7, type: 'gold' | 'silver' = 'gold') {
  const data = [];
  const basePrice = type === 'gold' ? 285.50 : MOCK_SILVER_PRICE;
  
  // Adjust step based on days to keep chart clean
  const step = days > 30 ? 2 : 1;
  
  for (let i = days; i >= 0; i -= step) {
    const date = new Date();
    date.setDate(date.getDate() - i);
    data.push({
      date: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      price: basePrice + (Math.random() * (type === 'gold' ? 10 : 0.5) - (type === 'gold' ? 5 : 0.25))
    });
  }
  return data;
}

export async function fetchRegionalGoldPrices(): Promise<RegionalGoldPrice[]> {
  // In a real app, this would be an actual API call.
  // We'll simulate a fetch with a small delay and slight random variations to the mock data.
  return new Promise((resolve) => {
    setTimeout(() => {
      const updatedPrices = REGIONAL_GOLD_PRICES.map(p => ({
        ...p,
        price: p.price + (Math.random() * 2 - 1), // Simulate live updates
        change: p.change + (Math.random() * 0.2 - 0.1)
      }));
      resolve(updatedPrices);
    }, 800);
  });
}
