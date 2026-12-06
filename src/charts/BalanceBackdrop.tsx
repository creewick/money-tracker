import { BalanceGrid } from './BalanceGrid';
import type { BalanceChartLayer } from './BalanceChartLayer';
import { BalanceLayerSvg } from './BalanceLayerSvg';
import { BalanceMarks } from './BalanceMarks';
import { BalanceNowLine } from './BalanceNowLine';

export function BalanceBackdrop(layer: BalanceChartLayer): React.JSX.Element {
  return (
    <BalanceLayerSvg geo={layer.geo}>
      <BalanceGrid {...layer} />
      <BalanceMarks {...layer} />
      <BalanceNowLine {...layer} />
    </BalanceLayerSvg>
  );
}
