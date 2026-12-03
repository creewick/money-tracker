import { budgetAccounts } from '../../../domain/summary/budgetAccounts';
import type { Ledger } from '../../../domain/summary/Ledger';
import type { GlassCardProps } from '../../../ui/GlassCard/GlassCardProps';
import { AccountColumns } from './AccountColumns';
import { BalanceSparkline } from './BalanceSparkline';
import { BalanceValue } from './BalanceValue';
import { CARD_HUES } from './CARD_HUES';

const MIN_ACCOUNTS_TO_SPLIT = 2;
const LOOK = { title: 'Баланс', hue: CARD_HUES.balance, artShape: 'wide' } as const;

export function balanceCard(ledger: Ledger): GlassCardProps {
  const children = <BalanceValue ledger={ledger} />;
  return { ...LOOK, children, art: <BalanceSparkline ledger={ledger} />, ...accountsFoot(ledger) };
}

function accountsFoot(ledger: Ledger): Pick<GlassCardProps, 'foot'> {
  if (budgetAccounts(ledger).length < MIN_ACCOUNTS_TO_SPLIT) return {};
  return { foot: <AccountColumns accounts={ledger.accounts} /> };
}
