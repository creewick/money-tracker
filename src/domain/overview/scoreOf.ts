import { daysBetween } from '../dates/daysBetween';
import type { Candidate } from './Candidate';
import { CHOICE_RULES } from './CHOICE_RULES';
import type { OverviewMemory } from './OverviewMemory';

type Context = { memory: OverviewMemory | null; today: string };

export function scoreOf(candidate: Candidate, { memory, today }: Context): number {
  const score = candidate.weight * candidate.strength;
  if (candidate.weight >= CHOICE_RULES.urgentWeight) return score;
  if (memory?.id === candidate.id) return -Infinity;
  const past = memory?.shown.filter(([date, id]) => id === candidate.id && date < today) ?? [];
  const ages = past.map(([date]) => daysBetween(date, today));
  return score - penaltyOf(Math.min(...ages));
}

function penaltyOf(age: number): number {
  if (age <= 1) return Infinity;
  if (age <= CHOICE_RULES.recentDays) return CHOICE_RULES.recentPenalty;
  return age <= CHOICE_RULES.weekDays ? CHOICE_RULES.weekPenalty : 0;
}
