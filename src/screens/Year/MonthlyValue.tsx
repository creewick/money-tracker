import { formatAmount } from '../../domain/format/formatAmount';
import { NBSP } from '../../domain/format/NBSP';
import { ValueWithCaption } from '../../ui/GlassCard/ValueWithCaption';
import { averageMonthly } from './averageMonthly';
import type { MonthlyLook } from './MonthlyLook';
import type { YearFigures } from './YearFigures';

type Props = { figures: YearFigures; pick: MonthlyLook['pick'] };

export function MonthlyValue({ figures, pick }: Props): React.JSX.Element {
  const average = formatAmount(averageMonthly(figures.months, pick));
  const caption = `${average}${NBSP}₸/мес.`;
  return <ValueWithCaption value={formatAmount(pick(figures.totals))} unit="₸" caption={caption} />;
}
