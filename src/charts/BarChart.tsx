import { useElementSize } from '../ui/useElementSize';
import type { BarChartData } from './BarChartData';
import { BarChartSvg } from './BarChartSvg';
import { layoutBarChart } from './layoutBarChart';
import { useBarInteraction } from './useBarInteraction';
import styles from './barChart.module.css';

type Props = { data: BarChartData; onPick: (index: number | null) => void };

export function BarChart({ data, onPick }: Props): React.JSX.Element {
  const { ref, size } = useElementSize();
  const geo = size.width > 0 && size.height > 0 ? layoutBarChart(data, size) : null;
  const onClick = useBarInteraction({ ref, geo, data, onPick });
  return (
    <div ref={ref} className={styles.chart} onClick={onClick}>
      {geo === null ? null : <BarChartSvg data={data} geo={geo} />}
    </div>
  );
}
