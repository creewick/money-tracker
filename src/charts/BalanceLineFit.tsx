import type { MonthBalanceLine } from '../domain/balance/MonthBalanceLine';
import { useElementSize } from '../ui/useElementSize';
import { BalanceLine } from './BalanceLine';
import styles from './charts.module.css';

type Props = { line: MonthBalanceLine; tone?: 'saving' | undefined };

export function BalanceLineFit({ line, tone }: Props): React.JSX.Element {
  const { ref, size } = useElementSize();
  const ready = size.width > 0 && size.height > 0;
  return (
    <div ref={ref} className={styles.fit}>
      {ready ? <BalanceLine line={line} box={size} tone={tone} /> : null}
    </div>
  );
}
