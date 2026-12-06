import { BalanceEmpty } from './BalanceEmpty';
import { BalanceGrid } from './BalanceGrid';
import type { BalanceChartLayer } from './BalanceChartLayer';
import { BalanceLines } from './BalanceLines';
import { BalanceMarks } from './BalanceMarks';
import { BalanceNowDot } from './BalanceNowDot';
import { BalanceNowLine } from './BalanceNowLine';
import { BalanceSelection } from './BalanceSelection';

export function BalanceChartLayers(layer: BalanceChartLayer): React.JSX.Element {
  const backdrop = [BalanceGrid, BalanceMarks, BalanceNowLine];
  const content = [BalanceLines, BalanceNowDot, BalanceEmpty, BalanceSelection];
  const layers = [...backdrop, ...content].map((Layer) => <Layer key={Layer.name} {...layer} />);
  return <>{layers}</>;
}
