import type { BalanceChartLayer } from './BalanceChartLayer';
import { BalanceMarkLabel } from './BalanceMarkLabel';

export function BalanceMarks({ data, geo }: BalanceChartLayer): React.JSX.Element {
  const marks = data.marks.map((mark) => (
    <BalanceMarkLabel key={mark.date} mark={mark} geo={geo} />
  ));
  return <g>{marks}</g>;
}
