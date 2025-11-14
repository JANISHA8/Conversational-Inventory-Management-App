// Main type for an item in the inventory
export interface InventoryItem {
  id: string; // Will be number from SQLite, but string is safer
  name: string;
  quantity: number;
  unit: string;
  price?: number;
  category?: string;
  supplier?: string;
  notes?: string;
  lowStockThreshold?: number;
  trend?: 'up' | 'down'; // For dashboard/inventory
}

// Type for the AI Insights screen data
export interface AiInsightsResponse {
  keyInsights: KeyInsight[];
  stockFillingRecommendations: StockRecommendation[];
  newProductRecommendations: NewProductRecommendation[];
}

export interface KeyInsight {
  id: string;
  type: 'stock_alert' | 'demand_surge' | 'slow_moving' | 'new_product';
  title: string;
  message: string;
  cta: string;
  targetScreen: string;
}

export interface StockRecommendation {
  id: string;
  name: string;
  reason: string;
  currentStock: number;
  recommended: number;
  trend: 'up' | 'down';
}

export interface NewProductRecommendation {
  id: string;
  name: string;
  category: string;
  why: string;
  potential: string;
}