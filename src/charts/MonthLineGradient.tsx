import { BalanceFillGradient } from './BalanceFillGradient';

type Props = { id: string; height: number };

export function MonthLineGradient({ id, height }: Props): React.JSX.Element {
  const gradient = <BalanceFillGradient id={id} height={height} />;
  return <defs>{gradient}</defs>;
}
