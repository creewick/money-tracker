import type { MonthBalanceLine } from '../domain/balance/MonthBalanceLine';
import { BalanceLineArt } from './BalanceLineArt';
import { shapeBalanceLine } from './shapeBalanceLine';
import { useSvgId } from './useSvgId';

export function BalanceLine({ line }: { line: MonthBalanceLine }): React.JSX.Element | null {
  const id = useSvgId('balance');
  const shape = shapeBalanceLine(line);
  return shape === null ? null : <BalanceLineArt id={id} shape={shape} />;
}
