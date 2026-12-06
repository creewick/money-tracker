import type { Category } from '../categories/Category';
import type { StatementOperation } from '../statement/StatementOperation';
import { sumCategoryExpenses } from '../summary/sumCategoryExpenses';
import { sumMonthTotals } from '../summary/sumMonthTotals';
import { depositFlows } from './depositFlows';
import { percentsOf } from './percentsOf';
import type { RuleBreakdown } from './RuleBreakdown';
import { splitByNeed } from './splitByNeed';
import { sumAmounts } from './sumAmounts';

type Input = {
  operations: readonly StatementOperation[];
  categories: readonly Category[];
  month: string;
};

export function ruleMonth({ operations, categories, month }: Input): RuleBreakdown {
  const { income } = sumMonthTotals(operations, categories, month);
  const rows = sumCategoryExpenses({ operations, categories, month });
  const { needRows, wantRows } = splitByNeed(rows, categories);
  const { put, took } = depositFlows(operations, month);
  const [need, want] = [sumAmounts(needRows), sumAmounts(wantRows)];
  const amounts = { need, want, save: Math.max(0, put - took, income - need - want) };
  const base = Math.max(income, need + want + amounts.save);
  return { base, amounts, percents: percentsOf(amounts, base), needRows, wantRows, put, took };
}
