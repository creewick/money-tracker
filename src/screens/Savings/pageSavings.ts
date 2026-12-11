import { pageMonths } from '../../domain/monthly/pageMonths';
import { savingsAhead } from '../../domain/savings/savingsAhead';
import { savingsAtMonthEnds } from '../../domain/savings/savingsAtMonthEnds';
import type { SavingsViewProps } from './SavingsViewProps';

export type PageSavings = {
  months: string[];
  ends: (number | null)[];
  ahead: (number | null)[];
};

export function pageSavings({ input, span }: SavingsViewProps, from: string): PageSavings {
  const months = pageMonths(from, span);
  const { ledger, today } = input;
  return {
    months,
    ends: savingsAtMonthEnds(ledger, months, today),
    ahead: savingsAhead(ledger, months, today),
  };
}
