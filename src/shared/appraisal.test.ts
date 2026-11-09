import { describe, expect, it } from 'vitest';
import { calculateAppraisal } from './appraisal.ts';

describe('Appraisal Engine', () => {
  it('prefers certified price guide when available', () => {
    const res = calculateAppraisal({
      title: '1921 Morgan Silver Dollar MS65',
      guidePrice: 220,
      ebaySoldMedian: 200,
      ebaySoldCount: 5,
    });
    expect(res.marketValue).toBe(220);
    expect(res.basis).toBe('price-guide');
    expect(res.suggestedMax).toBe(176); // 80% of 220
  });

  it('uses eBay sold comps when price guide is absent', () => {
    const res = calculateAppraisal({
      title: 'Pikachu Illustrator Promo',
      ebaySoldMedian: 150,
      ebaySoldCount: 3,
    });
    expect(res.marketValue).toBe(150);
    expect(res.basis).toBe('ebay-sold-median');
    expect(res.suggestedMax).toBe(120);
  });

  it('enforces scrap melt floor over lower AI estimate', () => {
    const res = calculateAppraisal({
      title: '10 oz Silver Bar .999 Fine',
      aiEstimateMidpoint: 250,
      meltValue: 320,
    });
    expect(res.marketValue).toBe(320);
    expect(res.basis).toBe('melt');
    expect(res.suggestedMax).toBe(320); // melt uses 100% floor
  });

  it('returns insufficient data when no comps or estimates exist', () => {
    const res = calculateAppraisal({
      title: 'Unknown Vintage Trinket',
    });
    expect(res.marketValue).toBeNull();
    expect(res.suggestedMax).toBeNull();
    expect(res.basis).toBe('insufficient-data');
  });
});
