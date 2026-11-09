import type { AppraisalResult } from './types.ts';

export interface PriceInputs {
  title: string;
  guidePrice?: number;
  ebaySoldMedian?: number;
  ebaySoldCount?: number;
  aiEstimateMidpoint?: number;
  meltValue?: number;
  ceilingPercent?: number; // default 80
}

export function calculateAppraisal(inputs: PriceInputs): AppraisalResult {
  const ceilingPct = (inputs.ceilingPercent ?? 80) / 100;
  let marketValue: number | null = null;
  let basis: AppraisalResult['basis'] = 'insufficient-data';
  let confidence: AppraisalResult['confidence'] = 'low';
  let compCount = 0;

  // 1. Certified price guide
  if (inputs.guidePrice && inputs.guidePrice > 0) {
    marketValue = inputs.guidePrice;
    basis = 'price-guide';
    confidence = 'high';
    compCount = 10;
  }
  // 2. eBay sold comps (requires at least 2 sales)
  else if (inputs.ebaySoldMedian && (inputs.ebaySoldCount ?? 0) >= 2) {
    marketValue = inputs.ebaySoldMedian;
    basis = 'ebay-sold-median';
    confidence = (inputs.ebaySoldCount ?? 0) >= 4 ? 'high' : 'medium';
    compCount = inputs.ebaySoldCount ?? 0;
  }
  // 3. AI estimate midpoint
  else if (inputs.aiEstimateMidpoint && inputs.aiEstimateMidpoint > 0) {
    marketValue = inputs.aiEstimateMidpoint;
    basis = 'ai-estimate';
    confidence = 'low';
    compCount = 1;
  }

  // 4. Melt floor constraint
  const melt = inputs.meltValue && inputs.meltValue > 0 ? inputs.meltValue : null;
  if (melt !== null) {
    if (marketValue === null || marketValue < melt) {
      marketValue = melt;
      basis = 'melt';
      confidence = 'high';
    }
  }

  // Suggested max calculation: ceiling % of marketValue, but bounded below by melt
  let suggestedMax: number | null = null;
  if (marketValue !== null) {
    if (basis === 'melt') {
      suggestedMax = melt;
    } else {
      const calculatedMax = Math.round(marketValue * ceilingPct * 100) / 100;
      suggestedMax = melt !== null ? Math.max(calculatedMax, melt) : calculatedMax;
    }
  }

  return {
    title: inputs.title,
    marketValue,
    suggestedMax,
    meltFloor: melt,
    basis,
    confidence,
    compCount,
    sourceBreakdown: {
      guidePrice: inputs.guidePrice,
      ebaySoldMedian: inputs.ebaySoldMedian,
      meltValue: melt ?? undefined,
      aiEstimateMidpoint: inputs.aiEstimateMidpoint,
    },
  };
}
