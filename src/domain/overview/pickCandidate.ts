import type { Candidate } from './Candidate';
import type { OverviewMemory } from './OverviewMemory';
import { scoreOf } from './scoreOf';

type Context = { memory: OverviewMemory | null; today: string };

export function pickCandidate(
  candidates: readonly Candidate[],
  context: Context,
): Candidate | null {
  const ranked = candidates.map((candidate) => rankOf(candidate, context));
  ranked.sort((a, b) => compare(a.score, b.score) || a.seen.localeCompare(b.seen));
  return ranked[0]?.candidate ?? null;
}

function rankOf(candidate: Candidate, context: Context) {
  const last = context.memory?.shown.findLast(([, id]) => id === candidate.id);
  return { candidate, score: scoreOf(candidate, context), seen: last?.[0] ?? '' };
}

function compare(a: number, b: number): number {
  return a === b ? 0 : Math.sign(b - a);
}
