import { BalanceBackdrop } from './BalanceBackdrop';
import type { BalanceChartLayer } from './BalanceChartLayer';
import { BalanceFront } from './BalanceFront';
import { BalanceLinesReveal } from './BalanceLinesReveal';

export function BalanceChartSvg(layer: BalanceChartLayer): React.JSX.Element {
  return (
    <>
      <BalanceBackdrop {...layer} />
      <BalanceLinesReveal {...layer} />
      <BalanceFront {...layer} />
    </>
  );
}
