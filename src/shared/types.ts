// Core TypeScript interfaces for eBay Live Assistant

export type ShowCategory =
  | 'cards'
  | 'coins'
  | 'jewelry'
  | 'luxury'
  | 'collectibles'
  | 'comics'
  | 'electronics'
  | 'tools'
  | 'estate'
  | 'wholesale'
  | 'general';

export interface LotInfo {
  lotNumber?: string;
  itemId?: string;
  title: string;
  imageUrl?: string;
  currentBid: number;
  nextBid: number;
  leadingBidder?: string;
  endTime?: number; // epoch ms
  isClosed: boolean;
  buyItNowPrice?: number;
  shippingPrice: number;
  condition?: string;
  notes?: string;
}

export interface LiveSessionState {
  streamId: string;
  title: string;
  sellerHandle: string;
  sellerFeedbackRating?: number;
  sellerFeedbackCount?: number;
  viewers: number;
  activeLot: LotInfo | null;
  totalRevenue: number;
  orderCount: number;
  topBuyers: Array<{ handle: string; spend: number; orders: number }>;
  showCategory: ShowCategory;
  isLive: boolean;
}

export interface AppraisalResult {
  itemId?: string;
  title: string;
  year?: string;
  grade?: string;
  certNumber?: string;
  gradingCompany?: 'PSA' | 'BGS' | 'CGC' | 'SGC' | 'PCGS' | 'NGC';
  marketValue: number | null;
  suggestedMax: number | null;
  meltFloor: number | null;
  basis: 'price-guide' | 'ebay-sold-median' | 'tcg-market' | 'ai-estimate' | 'melt' | 'insufficient-data';
  confidence: 'high' | 'medium' | 'low';
  compCount: number;
  notes?: string;
  sourceBreakdown?: {
    ebaySoldMedian?: number;
    guidePrice?: number;
    meltValue?: number;
    aiEstimateMidpoint?: number;
  };
}

export interface BidGuardConfig {
  lotCeilingAmount?: number;
  ceilingPercentOfMarket: number; // e.g. 80
  streamBudget: number;
  dailyBudget: number;
  stateSalesTaxPercent: number; // e.g. 8.25
  requireSafetyHold: boolean;
}

export interface BidGuardStatus {
  isSafe: boolean;
  proposedBid: number;
  landedCost: number;
  exceedsLotCeiling: boolean;
  exceedsBudget: boolean;
  isJumpBid: boolean;
  holdRequired: boolean;
  warningMessage?: string;
}

export type DealBadge = 'STEAL' | 'DEAL' | 'FAIR' | 'OVERPRICED' | 'NO_PRICE';

export interface ShopProduct {
  itemId: string;
  title: string;
  imageUrl?: string;
  binPrice: number;
  stockCount: number;
  soldMedian: number | null;
  dealBadge: DealBadge;
  netFlipProfit: number | null;
  roiPercent: number | null;
  isWishlistMatch?: boolean;
}

export interface PurchaseRecord {
  id: string;
  streamId: string;
  sellerHandle: string;
  itemId?: string;
  title: string;
  winningBid: number;
  shipping: number;
  tax: number;
  totalLandedCost: number;
  appraisedMarketValue: number | null;
  instantEquity: number | null;
  timestamp: number;
}

export interface AlertNotification {
  id: string;
  type: 'outbid' | 'timer-urgent' | 'wishlist-hit' | 'steal-detected' | 'chat-mention' | 'win';
  title: string;
  message: string;
  timestamp: number;
  priority: 'low' | 'normal' | 'high';
}

export interface UserSettings {
  geminiApiKey: string;
  openAiApiKey: string;
  anthropicApiKey: string;
  openRouterApiKey: string;
  ollamaUrl: string;
  ollamaModel: string;
  ollamaOnly: boolean;

  pcgsToken: string;
  greysheetKey: string;
  greysheetToken: string;
  psaToken: string;
  discogsToken: string;
  ebayClientId: string;

  defaultCeilingPercent: number;
  defaultStreamBudget: number;
  salesTaxPercent: number;
  soundAlertsEnabled: boolean;
  autoShareIntervalSeconds: number;
  autoShareJitterPercent: number;
  autoShareMaxCount: number;
  homeCurrency: string;
}
