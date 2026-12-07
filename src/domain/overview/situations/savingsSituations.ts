import { addMonths } from '../../dates/addMonths';
import { lastDayOfMonth } from '../../dates/lastDayOfMonth';
import { formatAmount } from '../../format/formatAmount';
import { depositTotalOn } from '../../savings/depositTotalOn';
import type { Facts } from '../Facts';
import type { Match } from '../Match';
import { percentOf } from '../percentOf';
import { runwayValues } from '../runwayValues';
import type { Situation } from '../Situation';
import { strengthOf } from '../strengthOf';
import type { Values } from '../Values';

const RULES = { change: 5 };

function savingsChange(facts: Facts, direction: number): Match | null {
  const { ledger, month, savings } = facts;
  const before = depositTotalOn(ledger, lastDayOfMonth(addMonths(month, -1))) ?? 0;
  if (savings === null || before <= 0) return null;
  const percent = percentOf(savings - before, before) * direction;
  if (percent < RULES.change) return null;
  const values = { ...changeValues(facts, savings, before), ...runwayValues(facts).all };
  return { values, strength: strengthOf(percent, RULES.change) };
}

function changeValues({ ledger }: Facts, savings: number, before: number): Values {
  const account = ledger.accounts.find((a) => a.kind === 'deposit')?.name ?? '';
  const difference = formatAmount(Math.abs(savings - before));
  return { сумма: formatAmount(savings), счёт: account, разница: difference };
}

function runway(facts: Facts): Match | null {
  const { all, needs } = runwayValues(facts);
  if (all['срок'] === undefined) return null;
  return {
    values: { ...all, ...(needs['срок'] === undefined ? {} : { на_нужды: needs['срок'] }) },
  };
}

export const savingsSituations: readonly Situation[] = [
  { id: 'savings-up', weight: 58, find: (f) => savingsChange(f, 1) },
  { id: 'savings-down', weight: 64, find: (f) => savingsChange(f, -1) },
  { id: 'runway', weight: 26, find: runway },
];
