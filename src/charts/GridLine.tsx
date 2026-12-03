import { formatAxisValue } from '../domain/format/formatAxisValue';
import type { BarChartGeometry } from './BarChartGeometry';
import styles from './barChart.module.css';

const LABEL_GAP = 5;
const LABEL_SHIFT = 4;

type Props = { tick: number; geo: BarChartGeometry };

export function GridLine({ tick, geo }: Props): React.JSX.Element {
  const y = geo.y(tick);
  const label = { className: styles.label, x: geo.plotWidth + LABEL_GAP, y: y + LABEL_SHIFT };
  return (
    <>
      <line className={styles.grid} x1={0} x2={geo.plotWidth} y1={y} y2={y} />
      <text {...label}>{formatAxisValue(tick)}</text>
    </>
  );
}
