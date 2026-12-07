import type { Candidate } from './Candidate';
import type { Facts } from './Facts';
import { fillPhrase } from './fillPhrase';
import type { OverviewText } from './OverviewText';
import { PHRASES } from './PHRASES';
import type { Situation } from './Situation';
import type { Values } from './Values';

export function candidateOf(situation: Situation, facts: Facts): Candidate | null {
  const match = isAllowed(situation, facts) ? situation.find(facts) : null;
  if (match === null) return null;
  const { id, weight } = situation;
  const variants = (PHRASES[id] ?? []).map((phrase) => textOf(phrase, match.values));
  if (variants.every((variant) => variant === null)) return null;
  return { id, weight, strength: match.strength ?? 1, variants };
}

function isAllowed({ needsFresh }: Situation, { fresh }: Facts): boolean {
  return needsFresh !== true || fresh;
}

function textOf([title, text]: readonly [string, string], values: Values): OverviewText | null {
  const filled = fillPhrase(text, values);
  return filled === null ? null : { title, text: filled };
}
