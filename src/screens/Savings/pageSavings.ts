import { pageMonths } from '../../domain/monthly/pageMonths';
import { savingsAtMonthEnds } from '../../domain/savings/savingsAtMonthEnds';
import type { SavingsViewProps } from './SavingsViewProps';

export type PageSavings = { months: string[]; ends: (number | null)[] };

export function pageSavings({ input, span }: SavingsViewProps, from: string): PageSavings {
  const months = pageMonths(from, span);
  return { months, ends: savingsAtMonthEnds(input.ledger, months, input.today) };
}
