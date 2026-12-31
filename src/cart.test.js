import { describe, expect, it } from 'vitest';
import { calculateCartTotal } from './cart';

describe('calculateCartTotal', () => {
  it('adds multiple line items and quantities', () => {
    expect(calculateCartTotal([{ price: 100, quantity: 2 }, { price: 50, quantity: 3 }])).toBe(350);
  });
  it('returns zero for an empty cart', () => {
    expect(calculateCartTotal([])).toBe(0);
  });
  it('treats missing quantity as one', () => {
    expect(calculateCartTotal([{ price: 125 }])).toBe(125);
  });
  it('ignores a missing or invalid price safely', () => {
    expect(calculateCartTotal([{ quantity: 2 }, { price: 'bad', quantity: 1 }, { price: 20, quantity: 2 }])).toBe(40);
  });
  it('does not add negative values', () => {
    expect(calculateCartTotal([{ price: -10, quantity: 2 }, { price: 10, quantity: -3 }])).toBe(0);
  });
  it('handles a zero price', () => {
    expect(calculateCartTotal([{ price: 0, quantity: 5 }])).toBe(0);
  });
});
