import type { MonthBalanceLine } from '../domain/balance/MonthBalanceLine';
import { BalanceLineArt } from './BalanceLineArt';
import type { ChartBox } from './ChartBox';
import { shapeBalanceLine } from './shapeBalanceLine';
import { useSvgId } from './useSvgId';

type Props = { line: MonthBalanceLine; box?: ChartBox; tone?: 'saving' | undefined };

export function BalanceLine({ line, box, tone }: Props): React.JSX.Element | null {
  const id = useSvgId('balance');
  const shape = shapeBalanceLine(line, box);
  if (shape === null) return null;
  return <BalanceLineArt id={id} shape={shape} {...(box && { box })} tone={tone} />;
}
