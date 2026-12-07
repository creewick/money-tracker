import type { Candidate } from './Candidate';
import type { Overview } from './Overview';
import type { OverviewMemory } from './OverviewMemory';

type Context = { memory: OverviewMemory | null; today: string; stamp: string };

export function keptOverview(
  candidates: readonly Candidate[],
  { memory, today, stamp }: Context,
): Overview | null {
  if (memory?.date !== today || memory.stamp !== stamp) return null;
  const text = candidates.find((c) => c.id === memory.id)?.variants[memory.variant];
  return text ? { text, memory } : null;
}
