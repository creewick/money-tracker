import type { LineSeries } from './LineSeries';
import styles from './charts.module.css';

type Props = { series: LineSeries; fill: string; forecast?: boolean };

export function BalanceLineSeries({ series, fill, forecast = false }: Props): React.JSX.Element {
  const areas = series.areas.map((d) => (
    <path key={d} className={styles.area} d={d} fill={fill} data-forecast={forecast} />
  ));
  const lines = series.lines.map((d) => (
    <path key={d} className={styles.line} d={d} data-forecast={forecast} />
  ));
  return <>{[...areas, ...lines]}</>;
}
