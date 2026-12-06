import { BalancePeriodPage } from './BalancePeriodPage';
import type { BalanceViewProps } from './BalanceViewProps';
import { useRevealStart } from './useRevealStart';

export function useBalancePage(props: BalanceViewProps): (from: string) => React.JSX.Element {
  const { mode, period } = props.chart;
  const start = useRevealStart(mode, period.from);
  const revealOf = (from: string): boolean => from === start && from === period.from;
  return (from) => <BalancePeriodPage from={from} view={props} reveal={revealOf(from)} />;
}
