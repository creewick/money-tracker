import type { Group } from './Group';
import type { Spend } from './Spend';

export function groupSpends(spends: readonly Spend[], nameOf: (spend: Spend) => string): Group[] {
  const groups = new Map<string, Group>();
  for (const spend of spends) {
    const name = nameOf(spend);
    const { sum, count } = groups.get(name) ?? { sum: 0, count: 0 };
    groups.set(name, { name, sum: sum + spend.amount, count: count + 1 });
  }
  return [...groups.values()].sort((a, b) => b.sum - a.sum);
}
