import { merchantSubject } from './merchantSubject';
import type { Purchase } from './Purchase';

export function merchantParents(purchases: readonly Purchase[]): Map<string, string> {
  const parents = new Map<string, string>();
  for (const { record, categoryId } of purchases) {
    const subject = merchantSubject(record.merchantKey);
    if (!parents.has(subject)) parents.set(subject, categoryId);
  }
  return parents;
}
