import { formatSignedAmount } from '../../domain/format/formatSignedAmount';
import { NBSP } from '../../domain/format/NBSP';
import { ValueWithCaption } from '../../ui/GlassCard/ValueWithCaption';
import { averageMonthly } from './averageMonthly';
import type { YearFigures } from './YearFigures';

export function HeadlineValue({ figures }: { figures: YearFigures }): React.JSX.Element {
  const { totals, months } = figures;
  const average = averageMonthly(months, (month) => month.income - month.expenses);
  const caption = `${formatSignedAmount(average)}${NBSP}₸/мес.`;
  const value = formatSignedAmount(totals.income - totals.expenses);
  return <ValueWithCaption value={value} unit="₸" caption={caption} />;
}
