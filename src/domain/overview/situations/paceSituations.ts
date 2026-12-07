import { formatAmount } from '../../format/formatAmount';
import type { Facts } from '../Facts';
import type { Match } from '../Match';
import { percentOf } from '../percentOf';
import type { Situation } from '../Situation';
import { strengthOf } from '../strengthOf';

const RULES = { high: 20, low: 15, usual: 10, highFromDay: 5, lowFromDay: 10 };

function paceMatch({ spent, usualByNow, seenDays }: Facts): Match | null {
  if (usualByNow === null || usualByNow <= 0) return null;
  const percent = Math.abs(percentOf(spent - usualByNow, usualByNow));
  const values = { сумма: formatAmount(spent), обычно: formatAmount(usualByNow) };
  const gap = { разница: formatAmount(Math.abs(spent - usualByNow)), процент: String(percent) };
  const pace = { дней: String(seenDays), в_день: formatAmount(spent / seenDays) };
  return { values: { ...values, ...gap, ...pace } };
}

function deviation({ spent, usualByNow }: Facts): number {
  return usualByNow === null || usualByNow <= 0 ? 0 : percentOf(spent - usualByNow, usualByNow);
}

function paceHigh(facts: Facts): Match | null {
  const percent = deviation(facts);
  const match = paceMatch(facts);
  if (facts.seenDays < RULES.highFromDay || percent < RULES.high || match === null) return null;
  return { ...match, strength: strengthOf(percent, RULES.high) };
}

function paceLow(facts: Facts): Match | null {
  const percent = -deviation(facts);
  if (facts.seenDays < RULES.lowFromDay || percent < RULES.low) return null;
  return paceMatch(facts);
}

function paceUsual(facts: Facts): Match | null {
  return Math.abs(deviation(facts)) <= RULES.usual ? paceMatch(facts) : null;
}

export const paceSituations: readonly Situation[] = [
  { id: 'pace-high', weight: 70, find: paceHigh },
  { id: 'pace-low', weight: 60, needsFresh: true, find: paceLow },
  { id: 'pace-usual', weight: 30, find: paceUsual },
];
