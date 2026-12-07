import type { Category } from './Category';
import type { CategoryKind } from './CategoryKind';
import { SYSTEM_CATEGORY_IDS } from './SYSTEM_CATEGORY_IDS';

type Pick = { currentId: string; amount: number };

export function pickerKind(categories: readonly Category[], pick: Pick): CategoryKind {
  const current = categories.find(({ id }) => id === pick.currentId);
  if (current !== undefined && !SYSTEM_CATEGORY_IDS.has(current.id)) return current.kind;
  return pick.amount > 0 ? 'income' : 'expense';
}
