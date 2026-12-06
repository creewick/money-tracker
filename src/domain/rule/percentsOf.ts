import type { RuleShares } from './RuleShares';

const PERCENT = 100;

export function percentsOf(amounts: RuleShares, base: number): RuleShares {
  const share = (amount: number): number => (base > 0 ? (amount / base) * PERCENT : 0);
  return { need: share(amounts.need), want: share(amounts.want), save: share(amounts.save) };
}
