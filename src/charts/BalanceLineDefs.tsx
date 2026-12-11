import { BalanceDotCut } from './BalanceDotCut';
import { BalanceFillGradient } from './BalanceFillGradient';
import type { BalanceLineShape } from './BalanceLineShape';
import type { ChartBox } from './ChartBox';

type Props = { id: string; dot: BalanceLineShape['dot']; box: ChartBox };

export function BalanceLineDefs({ id, dot, box }: Props): React.JSX.Element {
  const fill = <BalanceFillGradient key="fill" id={`${id}-fill`} height={box.height} />;
  const cut = dot === null ? null : <BalanceDotCut key="cut" id={id} dot={dot} box={box} />;
  return <defs>{[fill, cut]}</defs>;
}
