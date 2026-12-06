import type { BarChartGeometry } from './BarChartGeometry';
import styles from './barChart.module.css';

export function svgBox({ width, height }: BarChartGeometry): object {
  return {
    className: styles.svg,
    width,
    height,
    viewBox: `0 0 ${String(width)} ${String(height)}`,
  };
}
