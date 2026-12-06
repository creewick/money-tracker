import { bindScreen } from '../../../app/bindScreen';
import { BalanceLine } from '../../../charts/BalanceLine';
import { buildMonthBalanceLine } from '../../../domain/balance/buildMonthBalanceLine';
import { monthEndBalance } from '../../../domain/balance/monthEndBalance';
import { monthOf } from '../../../domain/dates/monthOf';
import { budgetAccounts } from '../../../domain/summary/budgetAccounts';
import type { GlassCardProps } from '../../../ui/GlassCard/GlassCardProps';
import { BalanceFoot } from './BalanceFoot';
import { BalanceValue } from './BalanceValue';
import { CARD_HUES } from './CARD_HUES';
import type { SummaryInput } from './SummaryInput';

const MIN_ACCOUNTS_TO_SPLIT = 2;
const LOOK = { title: 'Баланс', hue: CARD_HUES.balance, artShape: 'wide' } as const;

export function balanceCard(input: SummaryInput): GlassCardProps {
  const { ledger, open } = input;
  const children = <BalanceValue ledger={ledger} />;
  const onOpen = bindScreen(open, { name: 'balance' });
  return { ...LOOK, children, onOpen, ...balanceArt(input), ...balanceFoot(input) };
}

function balanceArt({ forecast, today }: SummaryInput): Pick<GlassCardProps, 'art'> {
  if (forecast === null) return {};
  return { art: <BalanceLine line={buildMonthBalanceLine(forecast.timeline, monthOf(today))} /> };
}

function balanceFoot({ ledger, forecast, today }: SummaryInput): Pick<GlassCardProps, 'foot'> {
  const accounts = budgetAccounts(ledger);
  const split = accounts.length >= MIN_ACCOUNTS_TO_SPLIT;
  const monthEnd = forecast === null ? null : monthEndBalance(forecast.timeline, monthOf(today));
  if (!split && monthEnd === null) return {};
  return { foot: <BalanceFoot accounts={split ? accounts : null} monthEnd={monthEnd} /> };
}
