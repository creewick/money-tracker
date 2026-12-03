import type { BarChartLayer } from './BarChartLayer';
import { BarChartLayers } from './BarChartLayers';
import styles from './barChart.module.css';

export function BarChartSvg(layer: BarChartLayer): React.JSX.Element {
  const { width, height } = layer.geo;
  const viewBox = `0 0 ${String(width)} ${String(height)}`;
  const box = { className: styles.svg, width, height, viewBox };
  return (
    <svg {...box} aria-hidden="true">
      {<BarChartLayers {...layer} />}
    </svg>
  );
}
