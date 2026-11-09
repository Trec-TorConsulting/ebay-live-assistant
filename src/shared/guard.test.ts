import { describe, expect, it } from 'vitest';
import { getEbayBidIncrement, computeLandedCost, evaluateBidSafety } from './guard.ts';
import type { LotInfo, AppraisalResult, BidGuardConfig } from './types.ts';

describe('Bid Guard', () => {
  it('calculates correct eBay bid increments across value tiers', () => {
    expect(getEbayBidIncrement(0.5)).toBe(0.05);
    expect(getEbayBidIncrement(3.0)).toBe(0.25);
    expect(getEbayBidIncrement(15.0)).toBe(0.5);
    expect(getEbayBidIncrement(50.0)).toBe(1.0);
    expect(getEbayBidIncrement(150.0)).toBe(2.5);
    expect(getEbayBidIncrement(350.0)).toBe(5.0);
    expect(getEbayBidIncrement(750.0)).toBe(10.0);
    expect(getEbayBidIncrement(1500.0)).toBe(25.0);
    expect(getEbayBidIncrement(3000.0)).toBe(50.0);
    expect(getEbayBidIncrement(10000.0)).toBe(100.0);
  });

  it('computes exact landed cost with tax and shipping', () => {
    // $50 bid + $5 shipping + 8% tax ($4.00) = $59.00
    const landed = computeLandedCost(50, 5, 8);
    expect(landed).toBe(59);
  });

  it('warns and enforces hold when bid exceeds lot ceiling', () => {
    const lot: LotInfo = {
      title: '2023 Prizm Victor Wembanyama RC',
      currentBid: 40,
      nextBid: 41,
      shippingPrice: 5,
      isClosed: false,
    };
    const appraisal: AppraisalResult = {
      title: lot.title,
      marketValue: 100,
      suggestedMax: 80,
      meltFloor: null,
      basis: 'ebay-sold-median',
      confidence: 'high',
      compCount: 4,
    };
    const config: BidGuardConfig = {
      ceilingPercentOfMarket: 80,
      streamBudget: 500,
      dailyBudget: 1000,
      stateSalesTaxPercent: 8,
      requireSafetyHold: true,
    };

    const status = evaluateBidSafety(85, lot, appraisal, config, 0);
    expect(status.isSafe).toBe(false);
    expect(status.exceedsLotCeiling).toBe(true);
    expect(status.holdRequired).toBe(true);
    expect(status.warningMessage).toContain('exceeds ceiling');
  });

  it('permits safe bids within budget and ceiling', () => {
    const lot: LotInfo = {
      title: 'Charizard Base Set Unlimited',
      currentBid: 100,
      nextBid: 102.5,
      shippingPrice: 10,
      isClosed: false,
    };
    const appraisal: AppraisalResult = {
      title: lot.title,
      marketValue: 200,
      suggestedMax: 160,
      meltFloor: null,
      basis: 'ebay-sold-median',
      confidence: 'high',
      compCount: 5,
    };
    const config: BidGuardConfig = {
      lotCeilingAmount: 150,
      ceilingPercentOfMarket: 80,
      streamBudget: 500,
      dailyBudget: 1000,
      stateSalesTaxPercent: 7,
      requireSafetyHold: true,
    };

    const status = evaluateBidSafety(120, lot, appraisal, config, 50);
    expect(status.isSafe).toBe(true);
    expect(status.exceedsLotCeiling).toBe(false);
    expect(status.exceedsBudget).toBe(false);
    expect(status.holdRequired).toBe(false);
  });
});
