import { BalanceLineDefs } from './BalanceLineDefs';
import { BalanceLineDot } from './BalanceLineDot';
import { BalanceLineFills } from './BalanceLineFills';
import type { BalanceLineShape } from './BalanceLineShape';
import { CHART_BOX } from './CHART_BOX';
import type { ChartBox } from './ChartBox';
import { ChartSvg } from './ChartSvg';

type Props = { id: string; shape: BalanceLineShape; box?: ChartBox; tone?: 'saving' | undefined };

export function BalanceLineArt({ id, shape, box = CHART_BOX, tone }: Props): React.JSX.Element {
  const dot = shape.dot === null ? null : <BalanceLineDot dot={shape.dot} />;
  return (
    <ChartSvg motion="wipe" box={box} tone={tone}>
      <BalanceLineDefs id={id} dot={shape.dot} box={box} />
      <BalanceLineFills id={id} shape={shape} />
      {dot}
    </ChartSvg>
  );
}
