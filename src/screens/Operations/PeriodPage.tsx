import { PeriodChart } from './PeriodChart';
import type { ViewProps } from './ViewProps';
import styles from './Operations.module.css';

type Props = { from: string; view: ViewProps };

export function PeriodPage({ from, view: { data, chart } }: Props): React.JSX.Element {
  const index = chart.periods.findIndex((p) => p.from === from);
  const current = chart.periods.findIndex((p) => p.from === chart.period.from);
  const period = chart.periods[index];
  if (period === undefined || Math.abs(index - current) > 1)
    return <div className={styles.emptyPage} />;
  return <PeriodChart period={period} data={data} chart={chart} />;
}
