import { BalanceDotCut } from './BalanceDotCut';
import { BalanceFillGradient } from './BalanceFillGradient';
import type { BalanceLineShape } from './BalanceLineShape';

type Props = { id: string; dot: BalanceLineShape['dot'] };

export function BalanceLineDefs({ id, dot }: Props): React.JSX.Element {
  const fill = <BalanceFillGradient key="fill" id={`${id}-fill`} />;
  return <defs>{[fill, dot === null ? null : <BalanceDotCut key="cut" id={id} dot={dot} />]}</defs>;
}
