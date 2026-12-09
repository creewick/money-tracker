import type { SearchChip } from '../search/SearchChip';
import { DEBT_CATEGORY_ID } from './DEBT_CATEGORY_ID';
import type { DebtBalance } from './DebtBalance';

export function debtSearchChips(debt: DebtBalance, categoryName: string): SearchChip[] {
  const category: SearchChip = { kind: 'category', id: DEBT_CATEGORY_ID, label: categoryName };
  const merchants = debt.merchantKeys.map((id): SearchChip => ({
    kind: 'merchant',
    id,
    label: debt.name,
  }));
  return [category, ...merchants];
}
