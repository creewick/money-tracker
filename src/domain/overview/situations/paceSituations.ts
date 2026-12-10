import { formatAmount } from '../../format/formatAmount';
import type { Facts } from '../Facts';
import type { Match } from '../Match';
import { deviationWords } from '../deviationWords';
import { percentOf } from '../percentOf';
import type { Situation } from '../Situation';
import { strengthOf } from '../strengthOf';
import type { Values } from '../Values';

const RULES = { high: 20, low: 15, usual: 10, highFromDay: 5, lowFromDay: 10 };

function gapValues({ spent }: Facts, usual: number): Values {
  const signed = percentOf(spent - usual, usual);
  const amount = formatAmount(Math.abs(spent - usual));
  const words = deviationWords(signed);
  return { разница: amount, процент: String(Math.abs(signed)), отличие: words };
}

function paceMatch(facts: Facts): Match | null {
  const { spent, usualByNow, seenDays } = facts;
  if (usualByNow === null || usualByNow <= 0) return null;
  const values = { сумма: formatAmount(spent), обычно: formatAmount(usualByNow) };
  const pace = { дней: String(seenDays), в_день: formatAmount(spent / seenDays) };
  return { values: { ...values, ...gapValues(facts, usualByNow), ...pace } };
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
