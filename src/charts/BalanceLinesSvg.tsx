import type { BalanceChartLayer } from './BalanceChartLayer';
import { BalanceLines } from './BalanceLines';
import type { LinesBox } from './LinesBox';
import { linesViewBox } from './linesViewBox';
import styles from './balanceChart.module.css';

type Props = BalanceChartLayer & { box: LinesBox };

export function BalanceLinesSvg({ box, ...layer }: Props): React.JSX.Element {
  const { height } = layer.geo;
  const size = { width: box.width, height, viewBox: linesViewBox(box, height) };
  return (
    <svg className={styles.linesSvg} {...size} aria-hidden="true">
      <BalanceLines {...layer} />
    </svg>
  );
}
