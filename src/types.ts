export type Karat = '14' | '18' | '21' | '22' | '24';
export type Language = 'ar' | 'en';
export type RiskStyle = 'conservative' | 'moderate' | 'aggressive';
export type CalculatorType = 'gold' | 'silver' | 'jewelry' | 'diamond' | 'bar';

export interface DiamondQuality {
  carat: number;
  color: string;
  clarity: string;
  cut: string;
  basePrice: number;
  qualityFactor: number;
}

export interface UserProfile {
  uid: string;
  displayName?: string;
  email?: string;
  phoneNumber?: string;
  role: 'user' | 'admin';
  createdAt: string;
  language: Language;
  riskStyle: RiskStyle;
  monthlyBudget: number;
  autoGoldEnabled: boolean;
  smartTiming: boolean;
  lastAutoPurchaseDate?: string;
  investmentHistory: string[]; // For advisor memory
}

export interface PortfolioItem {
  id?: string;
  userId: string;
  karat: Karat;
  weight: number;
  purchasePrice: number;
  purchaseDate: string;
  type: 'bar' | 'jewelry';
  source?: 'manual' | 'auto' | 'direct' | 'sale';
}

export interface AdvisorMessage {
  id?: string;
  userId: string;
  role: 'user' | 'model';
  content: string;
  timestamp: string;
  audioData?: string; // Base64 audio
}

export interface GoldPrice {
  karat: Karat;
  price: number;
  change: number;
}

export interface RegionalGoldPrice {
  country: string;
  countryEn: string;
  currency: string;
  price: number;
  change: number;
}

export interface CommunityPost {
  id: string;
  userId: string;
  userName: string;
  userAvatar: string;
  content: string;
  timestamp: string;
  likes: number;
  comments: number;
  advisorComment?: string;
}

export interface SimulatorResult {
  optimistic: number;
  realistic: number;
  conservative: number;
}

export interface OpportunityIndexData {
  score: number;
  priceFactor: number;
  volatilityFactor: number;
  trendFactor: number;
  historicalFactor: number;
  advice: 'buy' | 'sell' | 'monitor';
}

export interface NewsItem {
  id: string;
  title: string;
  content: string;
  date: string;
  region: 'UAE' | 'Gulf' | 'Global';
  imageUrl?: string;
}

export interface LibraryItem {
  id: string;
  title: string;
  description: string;
  requirements: { document: string; reason: string }[];
}

export interface LimitOrder {
  id?: string;
  userId: string;
  targetPrice: number;
  amount: number;
  karat: Karat;
  status: 'pending' | 'executed' | 'cancelled';
  createdAt: string;
}
