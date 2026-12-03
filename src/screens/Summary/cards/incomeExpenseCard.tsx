import { Gauge } from '../../../charts/Gauge';
import type { GlassCardProps } from '../../../ui/GlassCard/GlassCardProps';
import { CARD_HUES } from './CARD_HUES';
import { gaugeShare } from './gaugeShare';
import { IncomeExpenseValue } from './IncomeExpenseValue';
import { monthTotalsOf } from './monthTotalsOf';
import { monthVerdict } from './monthVerdict';
import type { SummaryInput } from './SummaryInput';

export function incomeExpenseCard(input: SummaryInput): GlassCardProps {
  const totals = monthTotalsOf(input);
  const hue = totals.income >= totals.expenses ? CARD_HUES.surplus : CARD_HUES.deficit;
  const children = <IncomeExpenseValue totals={totals} />;
  const art = <Gauge share={gaugeShare(totals)} />;
  return { title: 'Доходы и расходы', hue, children, art, foot: monthVerdict(totals, input.today) };
}
