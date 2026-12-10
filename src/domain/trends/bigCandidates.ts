import { UNSORTED_CATEGORY_IDS } from '../periods/UNSORTED_CATEGORY_IDS';
import type { Purchase } from './Purchase';
import type { TrendSources } from './TrendSources';

export function bigCandidates({ purchases, regular, frame }: TrendSources): Purchase[] {
  const isCandidate = (p: Purchase): boolean =>
    p.month === frame.month &&
    !regular.has(p.record.merchantKey) &&
    !UNSORTED_CATEGORY_IDS.has(p.categoryId);
  return purchases.filter(isCandidate);
}
