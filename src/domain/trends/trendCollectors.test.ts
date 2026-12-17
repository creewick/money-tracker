import { describe, expect, it } from 'vitest';
import { buildTrends } from './buildTrends';
import { categories, earn, inEveryMonth, LAST, MONTH, on, shop, spend } from './trends.testing';
import type { OperationRecord } from '../search/OperationRecord';

function allTrendsOf(records: readonly OperationRecord[], hidden: string[] = []) {
  const input = {
    records,
    categories,
    regularKeys: new Set<string>(),
    hiddenMerchants: new Set(hidden),
    last: LAST,
  };
  return buildTrends(input)?.all ?? [];
}

describe('тренды продавцов', () => {
  const alpha = (month: string): OperationRecord[] => [
    shop(spend(on(month, 1), month === MONTH ? 40000 : 20000, 'groceries'), 'ALPHA'),
    spend(on(month, 20), 100, 'cafe'),
  ];

  it('находит продавца, у которого траты выросли', () => {
    const found = allTrendsOf(inEveryMonth(alpha)).find((t) => t.categoryId === 'm:buy:ALPHA');
    expect(found).toMatchObject({ kind: 'spending', current: 40000, usual: 20000 });
  });

  it('пропускает продавца, скрытого в настройках', () => {
    const ids = allTrendsOf(inEveryMonth(alpha), ['buy:ALPHA']).map((t) => t.categoryId);
    expect(ids).not.toContain('m:buy:ALPHA');
  });

  it('пропускает категорию, скрытую в трендах', () => {
    const hidden = categories.map((c) =>
      c.id === 'groceries' ? { ...c, showInTrends: false } : c,
    );
    const input = {
      records: inEveryMonth(alpha),
      categories: hidden,
      regularKeys: new Set<string>(),
      hiddenMerchants: new Set<string>(),
      last: LAST,
    };
    const ids = buildTrends(input)?.all.map((t) => t.categoryId);
    expect(ids).not.toContain('groceries');
  });
});

describe('доходы и сбережения', () => {
  const income = (month: string): OperationRecord[] => [
    spend(on(month, 1), 100, 'cafe'),
    earn(on(month, 5), month === '2026-09' ? 450000 : 300000),
  ];
  const savings = (month: string): OperationRecord[] => [
    spend(on(month, 1), month === '2026-09' ? 250000 : 100000, 'groceries'),
    spend(on(month, 20), 100, 'cafe'),
    earn(on(month, 5), 300000),
  ];

  it('находит рост дохода за последний полный месяц', () => {
    const found = allTrendsOf(inEveryMonth(income)).find((t) => t.kind === 'income');
    expect(found).toMatchObject({
      categoryId: '+',
      month: '2026-09',
      current: 450000,
      usual: 300000,
    });
  });

  it('находит падение сбережений', () => {
    const found = allTrendsOf(inEveryMonth(savings)).find((t) => t.kind === 'savings');
    expect(found).toMatchObject({ categoryId: '$', current: 49900, usual: 199900 });
  });
});

describe('дни недели', () => {
  const FRIDAY = '2026-10-16';
  const fridays = ['10-09', '10-02', '09-25', '09-18', '09-11', '09-04', '08-28', '08-21'];
  const records = [
    ...inEveryMonth((month) => [spend(on(month, 1), 100, 'cafe')]),
    ...fridays.map((day) => spend(`2026-${day}`, 10000, 'groceries')),
    spend(FRIDAY, 60000, 'groceries'),
    spend('2026-10-19', 100, 'cafe'),
  ];

  it('находит день недели с необычными тратами', () => {
    const found = allTrendsOf(records).find((t) => t.kind === 'weekday');
    expect(found).toMatchObject({
      categoryId: 'w:4',
      month: '2026-10',
      cutDay: 16,
      current: 60000,
    });
  });

  it('считает все траты дня, и неразобранные тоже', () => {
    const list = [...records, spend(FRIDAY, 5000, 'other')];
    const found = allTrendsOf(list).find((t) => t.kind === 'weekday');
    expect(found).toMatchObject({ current: 65000 });
    expect(found?.counted).toHaveLength(2);
  });

  it('пропускает дни с тратами из скрытых из трендов категорий', () => {
    const list = [...records, spend(FRIDAY, 5000, 'home')];
    const found = allTrendsOf(list).find((t) => t.kind === 'weekday');
    expect(found?.cutDay).not.toBe(16);
  });

  it('не находит ничего, если для сравнения мало недель', () => {
    const few = [spend(on(MONTH, 1), 100, 'cafe'), spend(FRIDAY, 60000, 'groceries')];
    expect(allTrendsOf(few).some((t) => t.kind === 'weekday')).toBe(false);
  });
});
