import { describe, expect, it } from 'vitest';
import { evaluateShopProduct } from './shop.ts';

describe('Shop & Buy-It-Now Evaluation', () => {
  it('identifies Steal when listed >30% below sold median and computes net flip profit', () => {
    // Listed at $50 BIN, sells on eBay for $100
    // Fees: $100 * 0.1325 + 0.30 = $13.55
    // Outbound shipping: $5.00
    // Net profit: $100 - $13.55 - $5.00 - $50 = $31.45
    // ROI: ($31.45 / $50) * 100 = 63%
    const product = evaluateShopProduct({
      itemId: 'ebay-12345',
      title: '2023 Bowman Chrome Draft Hobby Box',
      binPrice: 50,
      stockCount: 2,
      soldMedian: 100,
    });

    expect(product.dealBadge).toBe('STEAL');
    expect(product.netFlipProfit).toBe(31.45);
    expect(product.roiPercent).toBe(63);
  });

  it('identifies Deal when listed 15% to 30% below sold median', () => {
    const product = evaluateShopProduct({
      itemId: 'ebay-67890',
      title: 'PSA 9 Kobe Bryant Topps RC',
      binPrice: 80,
      stockCount: 1,
      soldMedian: 100,
    });

    expect(product.dealBadge).toBe('DEAL');
    expect(product.netFlipProfit).toBe(1.45);
  });

  it('flags Overpriced when priced >15% above sold median', () => {
    const product = evaluateShopProduct({
      itemId: 'ebay-99999',
      title: 'Common Base Card',
      binPrice: 30,
      stockCount: 1,
      soldMedian: 15,
    });

    expect(product.dealBadge).toBe('OVERPRICED');
    expect(product.netFlipProfit).toBeLessThan(0);
  });

  it('marks NO_PRICE when sold comps are absent', () => {
    const product = evaluateShopProduct({
      itemId: 'ebay-00000',
      title: 'Handmade item',
      binPrice: 25,
      stockCount: 1,
      soldMedian: null,
    });

    expect(product.dealBadge).toBe('NO_PRICE');
    expect(product.netFlipProfit).toBeNull();
  });
});
