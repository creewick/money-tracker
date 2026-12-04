import type { BalanceLineShape } from './BalanceLineShape';
import { BalanceLineSeries } from './BalanceLineSeries';

type Props = { id: string; shape: BalanceLineShape };

export function BalanceLineFills({ id, shape }: Props): React.JSX.Element {
  const fill = `url(#${id}-fill)`;
  const mask = shape.dot === null ? undefined : `url(#${id}-cut)`;
  const dashed = <BalanceLineSeries key="f" series={shape.forecast} fill={fill} forecast />;
  const solid = <BalanceLineSeries key="s" series={shape.fact} fill={fill} />;
  return <g mask={mask}>{[dashed, solid]}</g>;
}
