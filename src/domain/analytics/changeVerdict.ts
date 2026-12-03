import type { Category } from '../categories/Category';
import { SYSTEM_CATEGORY_IDS } from '../categories/SYSTEM_CATEGORY_IDS';
import { categoryName } from './categoryName';
import { categoryPhrase } from './categoryPhrase';
import type { ChangePhrase } from './ChangePhrase';
import { changeWords } from './changeWords';
import { isNotableChange } from './isNotableChange';
import type { SpendingChange } from './SpendingChange';
import type { SpendingChanges } from './SpendingChanges';

const TOTAL_MIN_SHARE = 0.16;
const AS_USUAL: ChangePhrase = { long: 'Траты как обычно', short: 'Как обычно' };

export function changeVerdict(
  changes: SpendingChanges,
  categories: readonly Category[],
): ChangePhrase {
  const notable = notableChanges(changes.categories);
  const pick = notable.find((c) => c.current > c.usual) ?? notable[0];
  if (pick !== undefined) return categoryPhrase(categoryName(categories, pick.categoryId), pick);
  return totalPhrase(changes.total);
}

function totalPhrase(total: SpendingChange): ChangePhrase {
  if (!isNotableChange(total, TOTAL_MIN_SHARE)) return AS_USUAL;
  const words = changeWords(total);
  return { long: `Всего ${words.long} обычного`, short: `Всего ${words.short}` };
}

function notableChanges(changes: readonly SpendingChange[]): SpendingChange[] {
  const difference = (c: SpendingChange): number => Math.abs(c.current - c.usual);
  return changes
    .filter((c) => !SYSTEM_CATEGORY_IDS.has(c.categoryId) && isNotableChange(c))
    .sort((a, b) => difference(b) - difference(a));
}
