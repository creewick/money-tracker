import { describe, expect, it } from 'vitest';
import { findRecurring } from './findRecurring';
import { forecastOperation, monthly, SIX_MONTHS } from './forecast.testing';

const window = { from: '2026-01-01', to: '2026-06-30' };
const subscription = { amount: -4990, merchantKey: 'TEST STREAM', categoryId: 'subscriptions' };
const shapes = (found: ReturnType<typeof findRecurring>) =>
  found.flatMap((p) => p.occurrences.map(({ day, amount, varies }) => ({ day, amount, varies })));

describe('findRecurring', () => {
  it('находит платёж раз в месяц в похожий день с похожей суммой', () => {
    const found = findRecurring(monthly(SIX_MONTHS, '05', subscription), window, SIX_MONTHS);
    expect(shapes(found)).toEqual([{ day: 5, amount: -4990, varies: false }]);
    expect(found[0]?.categoryId).toBe('subscriptions');
    expect(found[0]?.occurrences[0]?.paid.has('2026-03')).toBe(true);
  });

  it('терпит один пропущенный месяц из многих', () => {
    const ops = monthly(
      ['2026-01', '2026-02', '2026-04', '2026-05', '2026-06'],
      '05',
      subscription,
    );
    expect(findRecurring(ops, window, SIX_MONTHS)).toHaveLength(1);
  });

  it('новая подписка: три последних месяца подряд', () => {
    const ops = monthly(['2026-04', '2026-05', '2026-06'], '12', subscription);
    expect(findRecurring(ops, window, SIX_MONTHS)).toHaveLength(1);
  });

  it('не считает регулярным то, что было лишь иногда', () => {
    const ops = monthly(['2026-01', '2026-04'], '05', subscription);
    expect(findRecurring(ops, window, SIX_MONTHS)).toEqual([]);
  });

  it('отбрасывает платежи в разные дни месяца', () => {
    const days = ['02', '20', '09', '27', '14', '01'];
    const ops = SIX_MONTHS.map((m, i) =>
      forecastOperation({ ...subscription, date: `${m}-${days[i] ?? '01'}` }),
    );
    expect(findRecurring(ops, window, SIX_MONTHS)).toEqual([]);
  });

  it('отбрасывает мелкие суммы и частых продавцов', () => {
    expect(
      findRecurring(
        monthly(SIX_MONTHS, '05', { ...subscription, amount: -150 }),
        window,
        SIX_MONTHS,
      ),
    ).toEqual([]);
    const shop = ['03', '07', '10', '14', '18', '21', '25', '28'].flatMap((d) =>
      monthly(SIX_MONTHS, d, { amount: -5000, merchantKey: 'TEST MARKET' }),
    );
    expect(findRecurring(shop, window, SIX_MONTHS)).toEqual([]);
  });

  it('зарплата 5 и 20, в выходной — раньше', () => {
    const employer = { merchantKey: 'TEST EMPLOYER' };
    const ops = [
      ...monthly(SIX_MONTHS, '05', { ...employer, amount: 200_000 }),
      ...monthly(SIX_MONTHS, '20', { ...employer, amount: 300_000 }),
    ].map((o) => (o.date === '2026-04-05' ? { ...o, date: '2026-04-03' } : o));
    expect(shapes(findRecurring(ops, window, SIX_MONTHS))).toEqual([
      { day: 5, amount: 200_000, varies: false },
      { day: 20, amount: 300_000, varies: false },
    ]);
  });

  it('один перевод среди других переводов тому же человеку', () => {
    const friend = { merchantKey: 'TEST FRIEND' };
    const regular = monthly(SIX_MONTHS, '06', { ...friend, amount: -20_000 });
    const random = [
      forecastOperation({ ...friend, date: '2026-02-14', amount: -3_500 }),
      forecastOperation({ ...friend, date: '2026-03-09', amount: -60_000 }),
      forecastOperation({ ...friend, date: '2026-05-25', amount: -1_200 }),
    ];
    const found = findRecurring([...regular, ...random], window, SIX_MONTHS);
    expect(shapes(found)).toEqual([{ day: 6, amount: -20_000, varies: false }]);
    expect(found[0]?.operations).toHaveLength(6);
  });

  it('две подписки одного продавца в разные дни', () => {
    const media = { merchantKey: 'TEST MEDIA' };
    const ops = [
      ...monthly(SIX_MONTHS, '06', { ...media, amount: -1_490 }),
      ...monthly(SIX_MONTHS, '10', { ...media, amount: -2_990 }),
    ];
    expect(shapes(findRecurring(ops, window, SIX_MONTHS)).map((o) => o.day)).toEqual([6, 10]);
  });

  it('сумма меняется — помечает и берёт среднюю', () => {
    const amounts = [-9_000, -9_800, -8_700, -10_400, -9_300, -11_000];
    const ops = SIX_MONTHS.map((m, i) =>
      forecastOperation({ date: `${m}-18`, amount: amounts[i] ?? 0 }),
    );
    const [bills] = shapes(findRecurring(ops, window, SIX_MONTHS));
    expect(bills?.varies).toBe(true);
    expect(bills?.day).toBe(18);
  });

  it('платёж 1-го числа, иногда приходящий 31-го', () => {
    const ops = monthly(SIX_MONTHS, '01', { amount: 15_000, merchantKey: 'TEST INTEREST' }).map(
      (o) => (o.date === '2026-04-01' ? { ...o, date: '2026-03-31' } : o),
    );
    const found = findRecurring(ops, window, SIX_MONTHS);
    expect(shapes(found)).toEqual([{ day: 1, amount: 15_000, varies: false }]);
    expect(found[0]?.occurrences[0]?.paid.has('2026-04')).toBe(true);
  });

  it('без двух полных месяцев ничего не ищет', () => {
    expect(findRecurring(monthly(SIX_MONTHS, '05', subscription), window, ['2026-01'])).toEqual([]);
  });
});
