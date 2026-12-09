import { describe, expect, it } from 'vitest';
import { bestPerSubject } from './bestPerSubject';
import { dropShadowedCategories } from './dropShadowedCategories';
import { limitTrends } from './limitTrends';
import { merchantKeyOfSubject } from './merchantKeyOfSubject';
import { merchantSubject } from './merchantSubject';
import { rankTrends } from './rankTrends';
import { fakeTrend } from './ranking.testing';
import { weekdayOfSubject } from './weekdayOfSubject';
import { weekdaySubject } from './weekdaySubject';

describe('subjects', () => {
  it('round-trips a merchant key', () => {
    expect(merchantKeyOfSubject(merchantSubject('buy:SHOP'))).toBe('buy:SHOP');
    expect(merchantKeyOfSubject('groceries')).toBeNull();
  });

  it('round-trips a weekday', () => {
    expect(weekdayOfSubject(weekdaySubject(4))).toBe(4);
    expect(weekdayOfSubject('groceries')).toBeNull();
    expect(weekdayOfSubject('w:x')).toBeNull();
  });
});

describe('bestPerSubject', () => {
  it('keeps the highest impact for each subject', () => {
    const trends = [
      fakeTrend({ id: 'cafe', kind: 'count', impact: 10 }),
      fakeTrend({ id: 'cafe', kind: 'check', impact: 30 }),
      fakeTrend({ id: 'taxi', impact: 5 }),
    ];
    expect(bestPerSubject(trends).map((t) => t.kind)).toEqual(['check', 'spending']);
  });
});

describe('dropShadowedCategories', () => {
  const parents = new Map([['m:shop', 'food']]);

  it('drops a category explained mostly by one merchant', () => {
    const trends = [
      fakeTrend({ id: 'food', impact: 100 }),
      fakeTrend({ id: 'm:shop', impact: 70 }),
    ];
    expect(dropShadowedCategories(trends, parents).map((t) => t.categoryId)).toEqual(['m:shop']);
  });

  it('keeps a category when the merchant explains a small part', () => {
    const trends = [
      fakeTrend({ id: 'food', impact: 100 }),
      fakeTrend({ id: 'm:shop', impact: 30 }),
    ];
    expect(dropShadowedCategories(trends, parents)).toHaveLength(2);
  });

  it('keeps a category when the change goes the other way', () => {
    const trends = [
      fakeTrend({ id: 'food', impact: 100 }),
      fakeTrend({ id: 'm:shop', impact: 90, change: -0.5 }),
    ];
    expect(dropShadowedCategories(trends, parents)).toHaveLength(2);
  });
});

describe('limitTrends', () => {
  it('shows at most five cards', () => {
    const kinds = ['spending', 'count', 'check', 'income', 'savings', 'weekday'] as const;
    const trends = kinds.map((kind, i) => fakeTrend({ id: String(i), kind, impact: 9 - i }));
    expect(limitTrends(trends)).toHaveLength(5);
  });

  it('allows three spending cards and two of any other kind', () => {
    const spending = [1, 2, 3, 4].map((i) => fakeTrend({ id: `s${String(i)}`, impact: 20 - i }));
    const counts = [1, 2, 3].map((i) =>
      fakeTrend({ id: `c${String(i)}`, kind: 'count', impact: 10 - i }),
    );
    const kinds = limitTrends([...spending, ...counts]).map((t) => t.kind);
    expect(kinds).toEqual(['spending', 'spending', 'spending', 'count', 'count']);
  });

  it('allows only one steady card', () => {
    const trends = [1, 2].map((i) => fakeTrend({ id: String(i), impact: 0, steady: true }));
    expect(limitTrends(trends)).toHaveLength(1);
  });
});

describe('rankTrends', () => {
  it('orders by impact and puts steady cards last', () => {
    const trends = [
      fakeTrend({ id: 'a', impact: 5 }),
      fakeTrend({ id: 'b', impact: 0, steady: true }),
      fakeTrend({ id: 'c', impact: 50 }),
    ];
    expect(rankTrends(trends, new Map()).map((t) => t.categoryId)).toEqual(['c', 'a', 'b']);
  });
});
