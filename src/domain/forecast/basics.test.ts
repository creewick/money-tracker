import { describe, expect, it } from 'vitest';
import { dayInMonth } from './dayInMonth';
import { fullMonths } from './fullMonths';
import { groupBy } from './groupBy';
import { historyWindow } from './historyWindow';
import { median } from './median';
import { shareOf } from './shareOf';
import { sumBy } from './sumBy';

describe('median', () => {
  it('берёт середину нечётного списка', () => {
    expect(median([5, 1, 3])).toBe(3);
  });

  it('усредняет две середины чётного списка', () => {
    expect(median([4, 1, 3, 2])).toBe(2.5);
  });

  it('пустой список даёт ноль', () => {
    expect(median([])).toBe(0);
  });
});

describe('fullMonths', () => {
  it('оставляет только месяцы целиком внутри периода', () => {
    expect(fullMonths({ from: '2026-01-15', to: '2026-04-30' })).toEqual([
      '2026-02',
      '2026-03',
      '2026-04',
    ]);
  });
});

describe('historyWindow', () => {
  it('ограничивает окно началом данных', () => {
    expect(historyWindow('2026-03-01', '2026-04-10', 90)).toEqual({
      from: '2026-03-01',
      to: '2026-04-10',
    });
  });

  it('отсчитывает дни назад от последней даты', () => {
    expect(historyWindow('2025-01-01', '2026-04-10', 9)).toEqual({
      from: '2026-04-01',
      to: '2026-04-10',
    });
  });
});

describe('dayInMonth', () => {
  it('прижимает число к концу короткого месяца', () => {
    expect(dayInMonth('2026-02', 31)).toBe('2026-02-28');
    expect(dayInMonth('2026-03', 5)).toBe('2026-03-05');
  });
});

describe('sumBy, groupBy, shareOf', () => {
  const items = [
    { k: 'a', v: 1 },
    { k: 'b', v: 3 },
    { k: 'a', v: 2 },
  ];

  it('складывает по ключу', () => {
    expect(sumBy(items, (i) => [i.k, i.v])).toEqual(
      new Map([
        ['a', 3],
        ['b', 3],
      ]),
    );
  });

  it('группирует по ключу', () => {
    expect(groupBy(items, (i) => i.k).get('a')).toHaveLength(2);
  });

  it('считает доли только положительных значений', () => {
    expect(
      shareOf(
        new Map([
          ['a', 3],
          ['b', 1],
          ['c', -5],
        ]),
      ),
    ).toEqual(
      new Map([
        ['a', 0.75],
        ['b', 0.25],
      ]),
    );
    expect(shareOf(new Map([['a', -1]]))).toEqual(new Map());
  });
});
