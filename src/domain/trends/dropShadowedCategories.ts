import { isShadowedBy } from './isShadowedBy';
import { merchantKeyOfSubject } from './merchantKeyOfSubject';
import type { Trend } from './Trend';

export function dropShadowedCategories(
  trends: readonly Trend[],
  parents: ReadonlyMap<string, string>,
): Trend[] {
  const merchants = trends.filter((t) => merchantKeyOfSubject(t.categoryId) !== null);
  const shadowed = (category: Trend): boolean =>
    merchants.some((m) => isShadowedBy(category, m, parents.get(m.categoryId)));
  return trends.filter((trend) => !shadowed(trend));
}
