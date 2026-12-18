import { describe, expect, it } from 'vitest';
import { currentPeriod } from './currentPeriod';
import { periodAgo } from './periodAgo';
import { periodKey } from './periodKey';
import { periodLabel } from './periodLabel';
import { periodRibbon } from './periodRibbon';
import { periodToday } from './periodToday';
import { previousPeriod } from './previousPeriod';
import { samePeriod } from './samePeriod';

const month = (id: string) => ({ kind: 'month', id }) as const;
const year = (id: string) => ({ kind: 'year', id }) as const;

describe('periodRibbon', () => {
  it('ставит год после последнего месяца этого года', () => {
    const ribbon = periodRibbon(['2025-11', '2025-12', '2026-01', '2026-02']);
    expect(ribbon.map(periodKey)).toEqual([
      'month:2025-11',
      'month:2025-12',
      'year:2025',
      'month:2026-01',
      'month:2026-02',
      'year:2026',
    ]);
  });

  it('для текущего года ставит итог после текущего месяца', () => {
    expect(periodRibbon(['2026-09']).at(-1)).toEqual(year('2026'));
  });

  it('пустой список месяцев даёт пустую ленту', () => {
    expect(periodRibbon([])).toEqual([]);
  });
});

describe('periodLabel', () => {
  it('у месяцев текущего года нет года, у прошлых он есть', () => {
    expect(periodLabel(month('2026-09'), '2026')).toBe('Сентябрь');
    expect(periodLabel(month('2025-12'), '2026')).toBe('Декабрь 2025');
  });

  it('подписывает итоги года', () => {
    expect(periodLabel(year('2026'), '2026')).toBe('Итоги 2026');
  });
});

describe('periodToday', () => {
  it('для текущего месяца и года возвращает сегодня', () => {
    expect(periodToday(month('2026-12'), '2026-12-18')).toBe('2026-12-18');
    expect(periodToday(year('2026'), '2026-12-18')).toBe('2026-12-18');
  });

  it('для прошлого месяца возвращает его последний день', () => {
    expect(periodToday(month('2026-02'), '2026-12-18')).toBe('2026-02-28');
  });
});

describe('currentPeriod и samePeriod', () => {
  it('текущий период — месяц сегодняшней даты', () => {
    expect(currentPeriod('2026-12-18')).toEqual(month('2026-12'));
  });

  it('различает месяц и год с одинаковым номером', () => {
    expect(samePeriod(month('2026-12'), month('2026-12'))).toBe(true);
    expect(samePeriod(month('2026'), year('2026'))).toBe(false);
  });
});

describe('previousPeriod и periodAgo', () => {
  it('находит предыдущий месяц и год и подписывает сравнение', () => {
    expect(previousPeriod(month('2026-01'))).toEqual(month('2025-12'));
    expect(previousPeriod(year('2026'))).toEqual(year('2025'));
    expect(periodAgo(year('2026'))).toBe('в 2025 году');
    expect(periodAgo(month('2026-01'))).toBe('в прошлом месяце');
  });
});
