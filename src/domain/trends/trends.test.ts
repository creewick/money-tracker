import { describe, expect, it } from 'vitest';
import { buildTrends } from './buildTrends';
import { changeSize } from './changeSize';
import { findTrendsFrame } from './findTrendsFrame';
import {
  HISTORY,
  LAST,
  MONTH,
  categories,
  inEveryMonth,
  on,
  repeated,
  shop,
  spend,
} from './trends.testing';
import { regularMerchantKeys } from './regularMerchantKeys';
import type { TrendsInput } from './TrendsInput';

const NO_KEYS: ReadonlySet<string> = new Set();

function trendsOf(
  records: TrendsInput['records'],
  regularKeys = NO_KEYS,
): ReturnType<typeof buildTrends> {
  return buildTrends({ records, categories, regularKeys, hiddenMerchants: new Set(), last: LAST });
}

describe('changeSize', () => {
  it('говорит процентами до двух раз', () => {
    expect(changeSize(0.4, 'нет')).toBe('40%');
    expect(changeSize(-0.3, 'нет')).toBe('30%');
  });

  it('говорит «в N раз» от двух раз и больше', () => {
    expect(changeSize(1, 'нет')).toBe('в 2 раза');
    expect(changeSize(-0.5, 'нет')).toBe('в 2 раза');
    expect(changeSize(5, 'нет')).toBe('в 6 раз');
  });

  it('при нуле возвращает слово «ничего»', () => {
    expect(changeSize(-1, 'нет трат')).toBe('нет трат');
  });
});

describe('findTrendsFrame', () => {
  it('берёт месяц последней выписки и три месяца до него', () => {
    const records = inEveryMonth((m) => [
      spend(on(m, 1), 100, 'cafe'),
      spend(on(m, 20), 100, 'cafe'),
    ]);
    expect(findTrendsFrame(records, LAST)).toMatchObject({
      month: MONTH,
      history: HISTORY,
      cutDay: 20,
    });
  });

  it('в первые дни месяца переходит на прошлый месяц', () => {
    const records = inEveryMonth((m) => [
      spend(on(m, 1), 100, 'cafe'),
      spend(on(m, 2), 100, 'cafe'),
    ]);
    expect(findTrendsFrame(records, '2026-10-02')?.month).toBe('2026-09');
  });

  it('без выписок кадра нет', () => {
    expect(findTrendsFrame([], null)).toBeNull();
  });
});

describe('траты по категориям', () => {
  const bump = (month: string) => [
    spend(on(month, 1), month === MONTH ? 40000 : 20000, 'groceries'),
    spend(on(month, 20), 100, 'cafe'),
  ];

  it('показывает категорию, где траты ушли от обычных на треть и больше', () => {
    const found = trendsOf(inEveryMonth(bump))?.all.find((t) => t.categoryId === 'groceries');
    expect(found).toMatchObject({ kind: 'spending', current: 40000, usual: 20000, steady: false });
  });

  it('добавляет все расходы вместе', () => {
    const ids = trendsOf(inEveryMonth(bump))?.all.map((t) => t.categoryId);
    expect(ids).toContain('*');
  });

  it('ровные траты помечает стабильными', () => {
    const even = (m: string) => [
      spend(on(m, 1), 20000, 'groceries'),
      spend(on(m, 20), 100, 'cafe'),
    ];
    const trends = trendsOf(inEveryMonth(even))?.all ?? [];
    expect(trends.find((t) => t.categoryId === 'groceries')).toMatchObject({ steady: true });
  });

  it('без двух прошлых месяцев ничего не показывает', () => {
    expect(trendsOf(bump(MONTH))?.trends).toEqual([]);
  });

  it('не показывает категории, скрытые по умолчанию', () => {
    const trip = (m: string) => [
      spend(on(m, 1), m === MONTH ? 90000 : 20000, 'travel'),
      spend(on(m, 20), 1, 'cafe'),
    ];
    const ids = trendsOf(inEveryMonth(trip))?.all.map((t) => t.categoryId);
    expect(ids).not.toContain('travel');
  });

  it('показывает скрытую по умолчанию категорию, когда её включили', () => {
    const trip = (m: string) => [
      spend(on(m, 1), m === MONTH ? 90000 : 20000, 'travel'),
      spend(on(m, 20), 1, 'cafe'),
    ];
    const enabled = categories.map((c) => (c.id === 'travel' ? { ...c, showInTrends: true } : c));
    const input = { records: inEveryMonth(trip), categories: enabled, last: LAST };
    const ids = buildTrends({ ...input, regularKeys: NO_KEYS, hiddenMerchants: NO_KEYS })?.all.map(
      (t) => t.categoryId,
    );
    expect(ids).toContain('travel');
  });

  it.each(['none', 'cash', 'transfer_out'])('никогда не показывает «%s»', (id) => {
    const make = (m: string) => [
      spend(on(m, 1), m === MONTH ? 90000 : 20000, id),
      spend(on(m, 20), 1, 'cafe'),
    ];
    const ids = trendsOf(inEveryMonth(make))?.all.map((t) => t.categoryId);
    expect(ids).not.toContain(id);
  });
});

describe('привычки', () => {
  const coffee = (m: string) => repeated(m, m === MONTH ? 12 : 5, [1500, 'cafe']);

  it('находит рост числа покупок', () => {
    const found = trendsOf(inEveryMonth(coffee))?.all.find(
      (t) => t.kind === 'count' && t.categoryId === 'cafe',
    );
    expect(found).toMatchObject({ categoryId: 'cafe', current: 12, usual: 5 });
  });

  it('находит рост среднего чека', () => {
    const check = (m: string) => [
      ...repeated(m, 5, [m === MONTH ? 3000 : 1500, 'cafe']),
      spend(on(m, 20), 1, 'games'),
    ];
    const found = trendsOf(inEveryMonth(check))?.all.find(
      (t) => t.kind === 'check' && t.categoryId === 'cafe',
    );
    expect(found).toMatchObject({ categoryId: 'cafe', current: 3000, usual: 1500 });
  });

  it('не считает регулярные платежи', () => {
    const records = inEveryMonth((m) => repeated(m, m === MONTH ? 12 : 5, [1500, 'cafe']));
    const keys = new Set(['buy:TEST SHOP']);
    expect(trendsOf(records, keys)?.trends.some((t) => t.kind !== 'spending')).toBe(false);
  });
});

describe('крупная покупка', () => {
  const small = repeated(MONTH, 9, [1000, 'groceries']);
  const sofa = shop(spend(on(MONTH, 19), 120000, 'household'), 'BIG SHOP');

  it('находит покупку, сильно выделяющуюся среди остальных', () => {
    const big = trendsOf([...small, sofa])?.big;
    expect(big?.purchase.amount).toBe(120000);
    expect(big?.share).toBeCloseTo(120000 / 129000);
  });

  it('не берёт переводы и регулярные платежи', () => {
    const transfer = shop(spend(on(MONTH, 19), 120000, 'transfer_out'), 'BIG SHOP');
    expect(trendsOf([...small, transfer])?.big).toBeNull();
    expect(trendsOf([...small, sofa], new Set(['buy:BIG SHOP']))?.big).toBeNull();
  });

  it('молчит, когда покупок мало или нет выделяющейся', () => {
    expect(trendsOf([...small.slice(0, 3), sofa])?.big).toBeNull();
    expect(trendsOf(repeated(MONTH, 9, [30000, 'groceries']))?.big).toBeNull();
  });
});

describe('regularMerchantKeys', () => {
  it('без прогноза ключей нет', () => {
    expect(regularMerchantKeys(null).size).toBe(0);
  });
});
