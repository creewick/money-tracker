import { useElementSize } from '../ui/useElementSize';
import type { BalanceChartData } from './BalanceChartData';
import { BalanceChartSvg } from './BalanceChartSvg';
import { layoutBalanceChart } from './layoutBalanceChart';
import { useBalanceInteraction } from './useBalanceInteraction';
import styles from './balanceChart.module.css';

type Props = {
  data: BalanceChartData;
  onPick: (date: string | null) => void;
  reveal: boolean;
};

export function BalanceChart({ data, onPick, reveal }: Props): React.JSX.Element {
  const { ref, size } = useElementSize();
  const geo = size.width > 0 && size.height > 0 ? layoutBalanceChart(data, size) : null;
  const onClick = useBalanceInteraction({ ref, geo, data, onPick });
  return (
    <div ref={ref} className={styles.chart} onClick={onClick}>
      {geo === null ? null : <BalanceChartSvg data={data} geo={geo} reveal={reveal} />}
    </div>
  );
}
