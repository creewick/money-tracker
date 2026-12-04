import { describe, expect, it } from 'vitest';
import { daysAheadText } from './daysAheadText';
import { scheduleItemNote } from './scheduleItemNote';
import { testPlan } from './plans.testing';
import { recurringPayment } from '../forecast/forecast.testing';

const plain = (text: string): string => text.replace(/\s/g, ' ');
const moment = { last: '2026-07-10', today: '2026-07-12' };
const plan = testPlan();
const item = (date: string, extra = {}) =>
  ({
    source: 'plan',
    date,
    amount: -100_000,
    categoryId: 'home',
    plan,
    payment: null,
    ...extra,
  }) as const;

describe('daysAheadText', () => {
  it('сегодня, завтра, через N дней', () => {
    expect(plain(daysAheadText('2026-07-12', '2026-07-12'))).toBe('сегодня');
    expect(plain(daysAheadText('2026-07-12', '2026-07-13'))).toBe('завтра');
    expect(plain(daysAheadText('2026-07-12', '2026-07-17'))).toBe('через 5 дней');
  });
});

describe('scheduleItemNote', () => {
  it('оплачен — дата из выписки и сумма, если отличается', () => {
    const paid = item('2026-07-10', { payment: { date: '2026-07-09', amount: -98_000 } });
    expect(plain(scheduleItemNote(paid, moment))).toBe('✓ 9 июля · −98 000 ₸');
  });

  it('прошёл без оплаты и впереди', () => {
    expect(plain(scheduleItemNote(item('2026-07-05'), moment))).toBe('5 июля · нет в выписке');
    expect(plain(scheduleItemNote(item('2026-07-20'), moment))).toBe('20 июля · через 8 дней');
  });

  it('по истории и разовый', () => {
    const history = {
      source: 'history',
      date: '2026-07-20',
      amount: -1,
      categoryId: 'x',
      merchantKey: 'k',
      name: 'k',
      payment: recurringPayment([]),
      varies: false,
    } as const;
    expect(plain(scheduleItemNote(history, moment))).toBe('20 июля · по истории');
    const once = { ...item('2026-07-20'), plan: testPlan({ repeat: 'once' }) };
    expect(plain(scheduleItemNote(once, moment))).toBe('20 июля · через 8 дней · разовый');
  });
});
