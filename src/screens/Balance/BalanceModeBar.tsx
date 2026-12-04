import { Segmented } from '../../ui/Segmented/Segmented';
import { MODE_OPTIONS } from '../Operations/MODE_OPTIONS';
import type { BalanceViewProps } from './BalanceViewProps';

export function BalanceModeBar({ chart, wide }: BalanceViewProps): React.JSX.Element {
  const modes = { label: 'Период', options: MODE_OPTIONS, value: chart.mode, compact: wide };
  return <Segmented {...modes} onChange={chart.setMode} />;
}
