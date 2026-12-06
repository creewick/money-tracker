import { interactionData } from './interactionData';
import type { MonthBarChartData } from './MonthBarChartData';
import { MonthBarSvg } from './MonthBarSvg';
import { useBarInteraction } from './useBarInteraction';
import { useMonthBarLayout } from './useMonthBarLayout';
import styles from './barChart.module.css';

type Props = { data: MonthBarChartData; onPick: (index: number | null) => void };

export function MonthBarChart({ data, onPick }: Props): React.JSX.Element {
  const { ref, geo } = useMonthBarLayout(data);
  const base = interactionData(data);
  const onClick = useBarInteraction({ ref, geo, data: base, onPick });
  return (
    <div ref={ref} className={styles.chart} onClick={onClick}>
      {geo === null ? null : <MonthBarSvg {...{ data, base, geo }} />}
    </div>
  );
}
