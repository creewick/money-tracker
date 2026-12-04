import type { FlowKind } from '../../domain/forecast/FlowKind';
import styles from './Balance.module.css';

const PERCENT = 100;

type Props = { kind: FlowKind; fact: number; total: number; scale: number };

export function ForecastBar({ kind, fact, total, scale }: Props): React.JSX.Element {
  const width = (value: number): string =>
    `${String(Math.min(PERCENT, (value / scale) * PERCENT))}%`;
  return (
    <span className={styles.bar} data-kind={kind} aria-hidden="true">
      {total > fact ? <i className={styles.barForecast} style={{ width: width(total) }} /> : null}
      {fact > 0 ? <i className={styles.barFact} style={{ width: width(fact) }} /> : null}
    </span>
  );
}
