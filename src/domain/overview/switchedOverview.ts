import { addDays } from '../dates/addDays';
import type { Candidate } from './Candidate';
import { CHOICE_RULES } from './CHOICE_RULES';
import { nextVariant } from './nextVariant';
import type { Overview } from './Overview';
import type { OverviewMemory } from './OverviewMemory';

type Context = { memory: OverviewMemory | null; today: string; stamp: string };

export function switchedOverview(picked: Candidate, context: Context): Overview | null {
  const variant = nextVariant(picked, context.memory?.variants[picked.id]);
  const text = picked.variants[variant];
  if (!text) return null;
  return { text, memory: memoryOf(picked.id, variant, context) };
}

function memoryOf(id: string, variant: number, context: Context): OverviewMemory {
  const { memory, today, stamp } = context;
  const since = addDays(today, -CHOICE_RULES.weekDays);
  const recent = (memory?.shown ?? []).filter(([date]) => date >= since);
  const shown = [...recent, [today, id] as const];
  const variants = { ...memory?.variants, [id]: variant };
  return { date: today, stamp, id, variant, shown, variants };
}
