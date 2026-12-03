import { BAR_CHART } from './BAR_CHART';
import type { BarChartLayer } from './BarChartLayer';
import { GridLine } from './GridLine';
import styles from './barChart.module.css';

type Props = Pick<BarChartLayer, 'geo'>;

export function BarChartGrid({ geo }: Props): React.JSX.Element {
  const lines = geo.ticks.map((tick) => <GridLine key={tick} tick={tick} geo={geo} />);
  const edge = { x1: 0.5, x2: 0.5, y1: BAR_CHART.top, y2: geo.baseline };
  return (
    <g>
      {lines}
      <line className={styles.grid} {...edge} />
    </g>
  );
}
