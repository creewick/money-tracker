import { describe, expect, it } from 'vitest';
import { NBSP } from '../../domain/format/NBSP';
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
  it('shows the month name for month trends', () => {
    expect(periodLabel(BASE)).toBe('Октябрь');
  });

  it('shows the same month name for whole-month trends', () => {
    expect(periodLabel({ ...BASE, kind: 'income' })).toBe('Октябрь');
  });

  it('shows the weekday and the date for a weekday trend', () => {
    expect(periodLabel({ ...BASE, kind: 'weekday', categoryId: 'w:4' })).toBe(
      `Пт, 16${NBSP}октября`,
    );
  });
});

describe('usualLabel', () => {
  it('за месяц, если срез — весь месяц', () => {
    expect(usualLabel({ ...BASE, cutDay: 31 })).toBe('Обычно за месяц');
  });

  it('counts the days for partial-month trends', () => {
    expect(usualLabel(BASE)).toBe(`Обычно за 16${NBSP}дней`);
  });

  it('declines a single day', () => {
    expect(usualLabel({ ...BASE, cutDay: 1 })).toBe(`Обычно за 1${NBSP}день`);
  });

  it('is plain for whole-month trends', () => {
    expect(usualLabel({ ...BASE, kind: 'savings' })).toBe('Обычно');
  });

  it('names the short weekday for weekday trends', () => {
    expect(usualLabel({ ...BASE, kind: 'weekday', categoryId: 'w:6' })).toBe('Обычно по Вс');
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
