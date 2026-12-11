import { pageMonths } from '../../domain/monthly/pageMonths';
import { savingsLine } from '../../domain/savings/savingsLine';
import type { SavingsViewProps } from './SavingsViewProps';

export type PageSavings = {
  months: string[];
  ends: readonly (number | null)[];
  forecast: readonly (number | null)[];
};

export function pageSavings({ input, span }: SavingsViewProps, from: string): PageSavings {
  const months = pageMonths(from, span);
  const { fact, forecast } = savingsLine(input.ledger, months, input.today);
  return { months, ends: fact, forecast };
}
