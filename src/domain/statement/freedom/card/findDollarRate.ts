import type { TextLine } from '../../TextLine';
import type { DollarSample } from './DollarSample';
import { sampleDollarRate } from './sampleDollarRate';

const PLAUSIBLE_RATE = { min: 350, max: 700 };

export function findDollarRate(cards: readonly (readonly TextLine[])[]): number | null {
  const samples = cards.map(sampleDollarRate).filter((sample) => sample !== null);
  const plausible = samples.filter(isPlausible).sort((a, b) => b.dollars - a.dollars);
  return plausible[0]?.rate ?? null;
}

function isPlausible({ rate }: DollarSample): boolean {
  return rate >= PLAUSIBLE_RATE.min && rate <= PLAUSIBLE_RATE.max;
}
