import type { Ledger } from '../../../domain/summary/Ledger';
import type { GlassCardProps } from '../../../ui/GlassCard/GlassCardProps';
import { AccountColumns } from './AccountColumns';
import { BalanceSparkline } from './BalanceSparkline';
import { BalanceValue } from './BalanceValue';
import { CARD_HUES } from './CARD_HUES';

export function balanceCard(ledger: Ledger): GlassCardProps {
  return {
    title: 'Баланс',
    hue: CARD_HUES.balance,
    artShape: 'wide',
    children: <BalanceValue ledger={ledger} />,
    art: <BalanceSparkline ledger={ledger} />,
    foot: <AccountColumns accounts={ledger.accounts} />,
  };
}
