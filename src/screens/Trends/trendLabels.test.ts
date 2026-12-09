import { describe, expect, it } from 'vitest';
import type { Trend } from '../../domain/trends/Trend';
import { periodLabel } from './periodLabel';
import { trendChips } from './trendChips';
import { usualLabel } from './usualLabel';

const BASE: Trend = {
  kind: 'spending',
  categoryId: 'cafe',
  month: '2026-10',
  cutDay: 16,
  values: [],
  current: 0,
  usual: 0,
  change: 0.5,
  steady: false,
  impact: 0,
};

describe('periodLabel', () => {
  it('shows the days since the start of the month', () => {
    expect(periodLabel(BASE)).toBe('1–16 октября');
  });

  it('shows a single day without a range', () => {
    expect(periodLabel({ ...BASE, cutDay: 1 })).toBe('1 октября');
  });

  it('shows the month name for whole-month trends', () => {
    expect(periodLabel({ ...BASE, kind: 'income' })).toBe('Октябрь');
  });

  it('shows the weekday and the date for a weekday trend', () => {
    expect(periodLabel({ ...BASE, kind: 'weekday', categoryId: 'w:4' })).toBe('Пт, 16 октября');
  });
});

describe('usualLabel', () => {
  it('is plain for ordinary trends', () => {
    expect(usualLabel(BASE)).toBe('Обычно');
  });

  it('names the weekday for weekday trends', () => {
    expect(usualLabel({ ...BASE, kind: 'weekday', categoryId: 'w:4' })).toBe('Обычно по пятницам');
  });
});

describe('trendChips', () => {
  it('filters by month and category', () => {
    expect(trendChips(BASE, 'Кафе').map((chip) => chip.kind)).toEqual(['period', 'category']);
  });

  it('filters by month and merchant', () => {
    const chips = trendChips({ ...BASE, categoryId: 'm:buy:SHOP' }, 'Shop');
    expect(chips[1]).toEqual({ kind: 'merchant', id: 'buy:SHOP', label: 'Shop' });
  });

  it('filters by month only for totals', () => {
    expect(trendChips({ ...BASE, categoryId: '*' }, 'Все расходы')).toHaveLength(1);
  });

  it('filters by the exact day for weekday trends', () => {
    const [chip] = trendChips({ ...BASE, kind: 'weekday', categoryId: 'w:4' }, 'Дни недели');
    expect(chip).toMatchObject({ kind: 'period', from: '2026-10-16', to: '2026-10-16' });
  });
});
