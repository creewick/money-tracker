import type { BarChartData } from './BarChartData';
import type { BarChartGeometry } from './BarChartGeometry';
import { MonthLineLayers } from './MonthLineLayers';
import type { MonthLineChartData } from './MonthLineChartData';
import { svgBox } from './svgBox';
import styles from './charts.module.css';

type Props = { data: MonthLineChartData; base: BarChartData; geo: BarChartGeometry };

export function MonthLineSvg({ data, base, geo }: Props): React.JSX.Element {
  return (
    <svg {...svgBox(geo)} aria-hidden="true">
      <g className={styles.chart} data-tone="saving">
        <MonthLineLayers {...{ data, base, geo }} />
      </g>
    </svg>
  );
}
