import { BalanceEmpty } from './BalanceEmpty';
import type { BalanceChartLayer } from './BalanceChartLayer';
import { BalanceLayerSvg } from './BalanceLayerSvg';
import { BalanceNowDot } from './BalanceNowDot';
import { BalanceSelection } from './BalanceSelection';

export function BalanceFront(layer: BalanceChartLayer): React.JSX.Element {
  return (
    <BalanceLayerSvg geo={layer.geo}>
      <BalanceNowDot {...layer} />
      <BalanceEmpty {...layer} />
      <BalanceSelection {...layer} />
    </BalanceLayerSvg>
  );
}
