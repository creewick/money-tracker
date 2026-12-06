import type { ReactNode } from 'react';
import type { BalanceChartGeometry } from './BalanceChartGeometry';
import styles from './balanceChart.module.css';

type Props = { geo: BalanceChartGeometry; children: ReactNode };

export function BalanceLayerSvg({ geo: { width, height }, children }: Props): React.JSX.Element {
  const viewBox = `0 0 ${String(width)} ${String(height)}`;
  return (
    <svg className={styles.svg} {...{ width, height, viewBox }} aria-hidden="true">
      {children}
    </svg>
  );
}
