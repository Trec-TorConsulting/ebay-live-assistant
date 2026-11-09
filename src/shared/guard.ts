import type { BidGuardConfig, BidGuardStatus, LotInfo, AppraisalResult } from './types.ts';

export function getEbayBidIncrement(currentBid: number): number {
  if (currentBid < 1.0) return 0.05;
  if (currentBid < 5.0) return 0.25;
  if (currentBid < 25.0) return 0.5;
  if (currentBid < 100.0) return 1.0;
  if (currentBid < 250.0) return 2.5;
  if (currentBid < 500.0) return 5.0;
  if (currentBid < 1000.0) return 10.0;
  if (currentBid < 2500.0) return 25.0;
  if (currentBid < 5000.0) return 50.0;
  return 100.0;
}

export function computeLandedCost(
  bidAmount: number,
  shippingPrice: number,
  taxPercent: number,
  handlingFee: number = 0,
): number {
  const tax = Math.round(bidAmount * (taxPercent / 100) * 100) / 100;
  return Math.round((bidAmount + shippingPrice + tax + handlingFee) * 100) / 100;
}

export function evaluateBidSafety(
  proposedBid: number,
  lot: LotInfo,
  appraisal: AppraisalResult | null,
  config: BidGuardConfig,
  currentStreamSpend: number = 0,
): BidGuardStatus {
  const increment = getEbayBidIncrement(lot.currentBid);
  const minValidBid = lot.currentBid + increment;
  const landedCost = computeLandedCost(proposedBid, lot.shippingPrice, config.stateSalesTaxPercent);

  // Ceiling determination: lot specific ceiling > suggestedMax > ceilingPercent of appraisal market value
  let effectiveCeiling = config.lotCeilingAmount;
  if (effectiveCeiling === undefined && appraisal?.suggestedMax) {
    effectiveCeiling = appraisal.suggestedMax;
  } else if (effectiveCeiling === undefined && appraisal?.marketValue) {
    effectiveCeiling = Math.round(appraisal.marketValue * (config.ceilingPercentOfMarket / 100) * 100) / 100;
  }

  const exceedsLotCeiling = effectiveCeiling !== undefined && proposedBid > effectiveCeiling;
  const exceedsBudget =
    config.streamBudget > 0 && currentStreamSpend + landedCost > config.streamBudget;
  const isJumpBid = proposedBid > lot.currentBid + increment * 3;

  let isSafe = true;
  let holdRequired = false;
  const warnings: string[] = [];

  if (proposedBid < minValidBid && lot.currentBid > 0) {
    isSafe = false;
    warnings.push(`Bid is below minimum increment ($${minValidBid.toFixed(2)})`);
  }

  if (exceedsLotCeiling && effectiveCeiling !== undefined) {
    isSafe = false;
    holdRequired = config.requireSafetyHold;
    warnings.push(`Bid ($${proposedBid.toFixed(2)}) exceeds ceiling ($${effectiveCeiling.toFixed(2)})`);
  }

  if (exceedsBudget) {
    isSafe = false;
    holdRequired = true;
    warnings.push(`Landed cost ($${landedCost.toFixed(2)}) exceeds remaining stream budget`);
  }

  if (isJumpBid) {
    warnings.push(`Jump bid detected (+3x increment)`);
  }

  return {
    isSafe,
    proposedBid,
    landedCost,
    exceedsLotCeiling,
    exceedsBudget,
    isJumpBid,
    holdRequired,
    warningMessage: warnings.join(' | ') || undefined,
  };
}
