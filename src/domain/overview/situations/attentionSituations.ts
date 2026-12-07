import { categoryOf } from '../../categories/categoryOf';
import { formatAmount } from '../../format/formatAmount';
import { formatDayMonth } from '../../format/formatDayMonth';
import { UNSORTED_CATEGORY_IDS } from '../../periods/UNSORTED_CATEGORY_IDS';
import { budgetAccounts } from '../../summary/budgetAccounts';
import { budgetCardOperations } from '../../summary/budgetCardOperations';
import type { Facts } from '../Facts';
import type { Match } from '../Match';
import type { Situation } from '../Situation';
import { strengthOf } from '../strengthOf';

const RULES = { count: 5, share: 0.1 };

function unsortedOf({ ledger, categories, month }: Facts) {
  return budgetCardOperations(ledger).filter(
    (o) => o.date.startsWith(month) && UNSORTED_CATEGORY_IDS.has(categoryOf(o, categories)),
  );
}

function unsorted(facts: Facts): Match | null {
  const operations = unsortedOf(facts);
  const sum = operations.reduce((all, o) => all + Math.abs(o.amount), 0);
  const big = sum > 0 && sum >= facts.spent * RULES.share;
  if (operations.length < RULES.count && !big) return null;
  const values = { число: String(operations.length), сумма: formatAmount(sum) };
  return { values, strength: strengthOf(operations.length, RULES.count) };
}

function negativeBalance({ ledger }: Facts): Match | null {
  const account = budgetAccounts(ledger, 'card').find((a) => (a.balance?.value ?? 0) < 0);
  if (!account?.balance) return null;
  const { date, value } = account.balance;
  const values = { счёт: account.name, дата: formatDayMonth(date) };
  return { values: { ...values, сумма: formatAmount(-value) } };
}

export const attentionSituations: readonly Situation[] = [
  { id: 'unsorted', weight: 75, find: unsorted },
  { id: 'negative-balance', weight: 96, find: negativeBalance },
];
