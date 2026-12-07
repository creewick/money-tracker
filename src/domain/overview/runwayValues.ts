import { savingsCoverage } from '../savings/savingsCoverage';
import { usualOutlay } from '../savings/usualOutlay';
import { budgetCardOperations } from '../summary/budgetCardOperations';
import { durationText } from './durationText';
import type { Facts } from './Facts';
import type { Values } from './Values';

type Runway = { all: Values; needs: Values };

export function runwayValues({ ledger, categories, month, savings }: Facts): Runway {
  const outlay = usualOutlay(budgetCardOperations(ledger), categories, month);
  const { all, needs } = savingsCoverage(savings ?? 0, outlay);
  return { all: term(all), needs: term(needs) };
}

function term(months: number | null): Values {
  return months === null || months <= 0 ? {} : { срок: durationText(months) };
}
