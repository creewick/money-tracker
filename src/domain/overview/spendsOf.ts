import { categoryOf } from '../categories/categoryOf';
import { spentAmount } from '../categories/spentAmount';
import { prettyMerchantName } from '../merchants/prettyMerchantName';
import type { StatementOperation } from '../statement/StatementOperation';
import { budgetCardOperations } from '../summary/budgetCardOperations';
import type { OverviewInput } from './OverviewInput';
import type { Spend } from './Spend';
import { shortName } from './shortName';

export function spendsOf({ ledger, categories }: OverviewInput): Spend[] {
  const spends = budgetCardOperations(ledger).map((o) => spendOf(o, categories));
  return spends.filter((spend) => spend.amount > 0).sort((a, b) => a.date.localeCompare(b.date));
}

function spendOf(o: StatementOperation, categories: OverviewInput['categories']): Spend {
  const categoryId = categoryOf(o, categories);
  const category = categories.find((c) => c.id === categoryId)?.name ?? categoryId;
  const merchant = shortName(prettyMerchantName(o.merchant));
  const amount = spentAmount(o, categories);
  return { date: o.date, amount, categoryId, category, merchant, isPurchase: o.type === 'buy' };
}
