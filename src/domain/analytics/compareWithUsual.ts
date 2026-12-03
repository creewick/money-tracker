import { monthOf } from '../dates/monthOf';
import { historyMonths } from './historyMonths';
import { monthSpan } from './monthSpan';
import { spendingBetween } from './spendingBetween';
import type { SpendingChange } from './SpendingChange';
import type { SpendingChanges } from './SpendingChanges';
import type { SpendingInput } from './SpendingInput';

const MIN_HISTORY_MONTHS = 2;
const DAY_START = 8;
const TOTAL = '*';

type Spent = ReadonlyMap<string, number>;

export function compareWithUsual(input: SpendingInput): SpendingChanges | null {
  const history = historyMonths(input.operations, input.today);
  if (history.length < MIN_HISTORY_MONTHS) return null;
  const days = Number(input.today.slice(DAY_START));
  const current = spendingBetween(input, monthSpan(monthOf(input.today), days));
  const past = history.map((month) => spendingBetween(input, monthSpan(month, days)));
  const ids = new Set([...current.keys(), ...past.flatMap((spent) => [...spent.keys()])]);
  const categories = [...ids].map((id) => change(id, current, past));
  return { categories, total: totalChange(categories) };
}

function change(categoryId: string, current: Spent, past: readonly Spent[]): SpendingChange {
  const usual = past.reduce((sum, spent) => sum + (spent.get(categoryId) ?? 0), 0) / past.length;
  return { categoryId, current: current.get(categoryId) ?? 0, usual };
}

function totalChange(changes: readonly SpendingChange[]): SpendingChange {
  const sum = (pick: (c: SpendingChange) => number): number =>
    changes.reduce((total, c) => total + pick(c), 0);
  return { categoryId: TOTAL, current: sum((c) => c.current), usual: sum((c) => c.usual) };
}
