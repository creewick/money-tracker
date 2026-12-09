import { bestPerSubject } from './bestPerSubject';
import { dropShadowedCategories } from './dropShadowedCategories';
import { limitTrends } from './limitTrends';
import type { Trend } from './Trend';

export function rankTrends(
  trends: readonly Trend[],
  parents: ReadonlyMap<string, string>,
): Trend[] {
  const distinct = dropShadowedCategories(bestPerSubject(trends), parents);
  return limitTrends([...distinct].sort((a, b) => b.impact - a.impact));
}
