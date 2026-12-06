import { BALANCE_LINES_BLEED } from './BALANCE_LINES_BLEED';
import type { BalanceChartLayer } from './BalanceChartLayer';
import { BalanceLinesSvg } from './BalanceLinesSvg';
import { ChartReveal } from './ChartReveal';
import { linesBoxStyle } from './linesBoxStyle';
import { measureLinesBox } from './measureLinesBox';
import styles from './balanceChart.module.css';

export function BalanceLinesReveal(layer: BalanceChartLayer): React.JSX.Element {
  const box = measureLinesBox(layer.data.points, layer.geo);
  return (
    <div className={styles.linesBox} style={linesBoxStyle(box, layer.geo.height)}>
      <ChartReveal bleed={BALANCE_LINES_BLEED} play={layer.reveal}>
        <BalanceLinesSvg {...layer} box={box} />
      </ChartReveal>
    </div>
  );
}
