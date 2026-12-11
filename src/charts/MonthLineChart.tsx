import type { MonthLineChartData } from './MonthLineChartData';
import { MonthLineSvg } from './MonthLineSvg';
import { useMonthLine } from './useMonthLine';
import styles from './barChart.module.css';

type Props = { data: MonthLineChartData; onPick: (index: number | null) => void };

export function MonthLineChart({ data, onPick }: Props): React.JSX.Element {
  const { ref, geo, base, onClick } = useMonthLine(data, onPick);
  return (
    <div ref={ref} className={styles.chart} onClick={onClick}>
      {geo === null ? null : <MonthLineSvg {...{ data, base, geo }} />}
    </div>
  );
}
