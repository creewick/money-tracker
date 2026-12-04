import { BalanceLineDefs } from './BalanceLineDefs';
import { BalanceLineDot } from './BalanceLineDot';
import { BalanceLineFills } from './BalanceLineFills';
import type { BalanceLineShape } from './BalanceLineShape';
import { ChartSvg } from './ChartSvg';

type Props = { id: string; shape: BalanceLineShape };

export function BalanceLineArt({ id, shape }: Props): React.JSX.Element {
  const dot = shape.dot === null ? null : <BalanceLineDot dot={shape.dot} />;
  return (
    <ChartSvg motion="wipe">
      <BalanceLineDefs id={id} dot={shape.dot} />
      <BalanceLineFills id={id} shape={shape} />
      {dot}
    </ChartSvg>
  );
}
