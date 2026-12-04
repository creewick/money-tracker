import type { FlowKind } from '../../domain/forecast/FlowKind';
import { formatAmount } from '../../domain/format/formatAmount';
import styles from './Balance.module.css';

const NONE = '—';

type Props = { kind: FlowKind; fact: number; total: number; past: boolean };

export function ForecastCells({ kind, fact, total, past }: Props): React.JSX.Element {
  return (
    <>
      <Cell value={fact} tone={kind === 'income' ? 'income' : 'fact'} />
      <Cell value={past ? 0 : total} tone="forecast" />
    </>
  );
}

function Cell({ value, tone }: { value: number; tone: string }): React.JSX.Element {
  const empty = Math.round(value) === 0;
  return (
    <span className={styles.cell} data-tone={empty ? 'none' : tone}>
      {empty ? NONE : formatAmount(value)}
    </span>
  );
}
