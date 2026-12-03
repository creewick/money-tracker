import { Sparkline } from '../../../charts/Sparkline';
import { balanceLine } from '../../../domain/summary/balanceLine';
import type { Ledger } from '../../../domain/summary/Ledger';
import { totalBalance } from '../../../domain/summary/totalBalance';

export function BalanceSparkline({ ledger }: { ledger: Ledger }): React.JSX.Element | null {
  const total = totalBalance(ledger);
  const values = total === null ? [] : balanceLine(ledger, total.date).map((point) => point.value);
  return values.length < 2 ? null : <Sparkline values={values} />;
}
