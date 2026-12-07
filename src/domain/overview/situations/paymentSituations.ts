import { formatAmount } from '../../format/formatAmount';
import { expensesAhead } from '../expensesAhead';
import type { Facts } from '../Facts';
import { itemName } from '../itemName';
import type { Match } from '../Match';
import type { Situation } from '../Situation';
import { total } from '../total';
import { whenValues } from '../whenValues';

const RULES = { bigDays: 3, bigShare: 0.1, soonDays: 1, weekDays: 7, weekCount: 2 };

function paymentMatch(facts: Facts, days: number, least: number): Match | null {
  const item = expensesAhead(facts, days).find((i) => -i.amount >= least);
  if (item === undefined) return null;
  const values = { платёж: itemName(item), сумма: formatAmount(-item.amount) };
  const rest = (facts.balance ?? 0) + item.amount;
  const money: Record<string, string> = {};
  if (facts.balance !== null) money['баланс'] = formatAmount(facts.balance);
  if (rest > 0) money['остаток'] = formatAmount(rest);
  return { values: { ...values, ...money, ...whenValues(facts.today, item.date) } };
}

function bigPayment(facts: Facts): Match | null {
  const monthly = facts.usualMonth ?? 0;
  return monthly <= 0 ? null : paymentMatch(facts, RULES.bigDays, monthly * RULES.bigShare);
}

function paymentsWeek(facts: Facts): Match | null {
  const items = expensesAhead(facts, RULES.weekDays);
  const first = items[0];
  if (first === undefined || items.length < RULES.weekCount) return null;
  const values = { число: String(items.length), сумма: formatAmount(-total(items)) };
  return { values: { ...values, платёж: itemName(first) } };
}

export const paymentSituations: readonly Situation[] = [
  { id: 'big-payment', weight: 90, needsFresh: true, find: bigPayment },
  { id: 'payment-soon', weight: 68, find: (f) => paymentMatch(f, RULES.soonDays, 1) },
  { id: 'payments-week', weight: 43, find: paymentsWeek },
];
