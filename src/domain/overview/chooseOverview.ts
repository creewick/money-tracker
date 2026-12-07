import type { Candidate } from './Candidate';
import type { Overview } from './Overview';
import type { OverviewMemory } from './OverviewMemory';
import { keptOverview } from './keptOverview';
import { pickCandidate } from './pickCandidate';
import { switchedOverview } from './switchedOverview';

type Context = { memory: OverviewMemory | null; today: string; stamp: string };

export function chooseOverview(
  candidates: readonly Candidate[],
  context: Context,
): Overview | null {
  const kept = keptOverview(candidates, context);
  if (kept !== null) return kept;
  const picked = pickCandidate(candidates, context);
  return picked === null ? null : switchedOverview(picked, context);
}
