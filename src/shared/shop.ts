import type { DealBadge, ShopProduct } from './types.ts';

export interface EvaluateProductOptions {
  itemId: string;
  title: string;
  binPrice: number;
  stockCount: number;
  soldMedian: number | null;
  outboundShipping?: number; // default $5.00
  ebayFeeRate?: number; // default 0.1325 (13.25%)
}

export function evaluateShopProduct(options: EvaluateProductOptions): ShopProduct {
  const {
    itemId,
    title,
    binPrice,
    stockCount,
    soldMedian,
    outboundShipping = 5.0,
    ebayFeeRate = 0.1325,
  } = options;

  if (soldMedian === null || soldMedian <= 0) {
    return {
      itemId,
      title,
      binPrice,
      stockCount,
      soldMedian: null,
      dealBadge: 'NO_PRICE',
      netFlipProfit: null,
      roiPercent: null,
    };
  }

  const ratio = binPrice / soldMedian;
  let dealBadge: DealBadge = 'FAIR';

  if (ratio <= 0.7) {
    dealBadge = 'STEAL'; // >30% discount
  } else if (ratio <= 0.85) {
    dealBadge = 'DEAL'; // 15-30% discount
  } else if (ratio > 1.15) {
    dealBadge = 'OVERPRICED';
  }

  // Net flip profit = Expected resale - eBay selling fee (13.25% + $0.30) - outbound shipping - cost
  const fees = Math.round((soldMedian * ebayFeeRate + 0.3) * 100) / 100;
  const netFlipProfit = Math.round((soldMedian - fees - outboundShipping - binPrice) * 100) / 100;
  const roiPercent = binPrice > 0 ? Math.round((netFlipProfit / binPrice) * 100) : 0;

  return {
    itemId,
    title,
    binPrice,
    stockCount,
    soldMedian,
    dealBadge,
    netFlipProfit,
    roiPercent,
  };
}
