import { BALANCE_CHART } from './BALANCE_CHART';
import type { BalanceChartLayer } from './BalanceChartLayer';
import { balancePaths } from './balancePaths';
import styles from './balanceChart.module.css';

export function BalanceLines({ data, geo }: BalanceChartLayer): React.JSX.Element {
  const { fact, forecast } = balancePaths(data.points, geo);
  const lone = data.points.length === 1 ? data.points[0] : undefined;
  const dot = lone && { cx: geo.x(lone.date), cy: geo.y(lone.value), r: BALANCE_CHART.dot };
  const dashed =
    forecast === null ? null : <path key="f" className={styles.line} d={forecast} data-forecast />;
  const solid = fact === null ? null : <path key="s" className={styles.line} d={fact} />;
  const single = dot && <circle key="d" className={styles.dot} {...dot} />;
  return <g className={styles.lines}>{[dashed, solid, single]}</g>;
}
