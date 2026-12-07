import { formatAmount } from '../../format/formatAmount';
import type { Facts } from '../Facts';
import { groupSpends } from '../groupSpends';
import type { Match } from '../Match';
import { percentOf } from '../percentOf';
import type { Situation } from '../Situation';
import { total } from '../total';

const RULES = { subscriptions: 3, rides: 10, transferShare: 15, yearMonths: 12 };

const ofCategory = ({ monthSpends }: Facts, id: string) =>
  monthSpends.filter((s) => s.categoryId === id);

function subscriptions(facts: Facts): Match | null {
  const spends = ofCategory(facts, 'subscriptions');
  const groups = groupSpends(spends, (s) => s.merchant);
  const top = groups[0];
  if (top === undefined || groups.length < RULES.subscriptions) return null;
  const values = { число: String(groups.length), сумма: formatAmount(total(spends)) };
  const year = formatAmount(total(spends) * RULES.yearMonths);
  return { values: { ...values, платёж: top.name, за_год: year } };
}

function transport(facts: Facts): Match | null {
  const spends = ofCategory(facts, 'transport');
  if (spends.length < RULES.rides) return null;
  const values = { число: String(spends.length), сумма: formatAmount(total(spends)) };
  return { values: { ...values, чек: formatAmount(total(spends) / spends.length) } };
}

function transfers(facts: Facts): Match | null {
  const spends = ofCategory(facts, 'transfer_out');
  const top = groupSpends(spends, (s) => s.merchant)[0];
  const percent = percentOf(total(spends), facts.spent);
  if (top === undefined || percent < RULES.transferShare) return null;
  const values = { число: String(spends.length), сумма: formatAmount(total(spends)) };
  return { values: { ...values, процент: String(percent), получатель: top.name } };
}

export const habitSituations: readonly Situation[] = [
  { id: 'subscriptions', weight: 31, find: subscriptions },
  { id: 'transport', weight: 29, find: transport },
  { id: 'transfers', weight: 27, find: transfers },
];
