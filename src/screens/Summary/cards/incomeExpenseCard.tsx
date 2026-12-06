import { bindScreen } from '../../../app/bindScreen';
import { monthEndVerdict } from '../../../domain/summary/monthEndVerdict';
import type { MonthTotals } from '../../../domain/summary/MonthTotals';
import type { GlassCardProps } from '../../../ui/GlassCard/GlassCardProps';
import { CARD_HUES } from './CARD_HUES';
import { incomeExpenseArt } from './incomeExpenseArt';
import { IncomeExpenseValue } from './IncomeExpenseValue';
import { monthProjectionOf } from './monthProjectionOf';
import { monthTotalsOf } from './monthTotalsOf';
import { monthVerdict } from './monthVerdict';
import type { SummaryInput } from './SummaryInput';

const TITLE = 'Доходы и расходы';

export function incomeExpenseCard(input: SummaryInput): GlassCardProps {
  const totals = monthTotalsOf(input);
  const projection = monthProjectionOf(input, totals);
  const onOpen = bindScreen(input.open, { name: 'incomeExpense' });
  return { ...cardParts(input, totals, projection), onOpen };
}

function cardParts(input: SummaryInput, totals: MonthTotals, projection: MonthTotals | null) {
  const children = <IncomeExpenseValue totals={totals} />;
  const art = incomeExpenseArt(totals, projection);
  const foot = footOf(input, totals, projection);
  return { title: TITLE, hue: hueOf(totals), children, art, foot };
}

function hueOf({ income, expenses }: MonthTotals): number {
  return income >= expenses ? CARD_HUES.surplus : CARD_HUES.deficit;
}

function footOf(input: SummaryInput, totals: MonthTotals, projection: MonthTotals | null): string {
  return projection === null ? monthVerdict(totals, input.today) : monthEndVerdict(projection);
}
