import { categoryOf } from '../categories/categoryOf';
import { isShownInTrends } from '../categories/isShownInTrends';
import { spentAmount } from '../categories/spentAmount';
import { merchantKey } from '../merchants/merchantKey';
import { prettyMerchantName } from '../merchants/prettyMerchantName';
import type { StatementOperation } from '../statement/StatementOperation';
import { budgetCardOperations } from '../summary/budgetCardOperations';
import type { OverviewInput } from './OverviewInput';
import type { Spend } from './Spend';
import { shortName } from './shortName';

export function spendsOf(input: OverviewInput): Spend[] {
  const visible = budgetCardOperations(input.ledger).filter((o) => isVisible(o, input));
  const spends = visible.map((o) => spendOf(o, input.categories));
  return spends.filter((spend) => spend.amount > 0).sort((a, b) => a.date.localeCompare(b.date));
}

function isVisible(o: StatementOperation, { categories, hiddenMerchants }: OverviewInput): boolean {
  const category = categories.find((c) => c.id === categoryOf(o, categories));
  const shown = category === undefined || isShownInTrends(category);
  return shown && !hiddenMerchants.has(merchantKey(o));
}

function spendOf(o: StatementOperation, categories: OverviewInput['categories']): Spend {
  const categoryId = categoryOf(o, categories);
  const category = categories.find((c) => c.id === categoryId)?.name ?? categoryId;
  const merchant = shortName(prettyMerchantName(o.merchant));
  const amount = spentAmount(o, categories);
  return { date: o.date, amount, categoryId, category, merchant, isPurchase: o.type === 'buy' };
}
