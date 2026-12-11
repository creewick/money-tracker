import { bindScreen } from '../../../app/bindScreen';
import type { Account } from '../../../domain/accounts/Account';
import { BalanceLineFit } from '../../../charts/BalanceLineFit';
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

type FootParts = { accounts: readonly Account[] | null; monthEnd: number | null };
const LOOK = { title: 'Баланс', hue: CARD_HUES.balance, artShape: 'wide' } as const;

export function balanceCard(input: SummaryInput): GlassCardProps {
  const { ledger, open } = input;
  const children = <BalanceValue ledger={ledger} />;
  const onOpen = bindScreen(open, { name: 'balance' });
  return { ...LOOK, children, onOpen, ...balanceArt(input), ...balanceFoot(input) };
}

function balanceArt({ forecast, today }: SummaryInput): Pick<GlassCardProps, 'art' | 'bleed'> {
  if (forecast === null) return {};
  const line = buildMonthBalanceLine(forecast.timeline, monthOf(today));
  return { art: <BalanceLineFit line={line} />, bleed: true };
}

function balanceFoot(input: SummaryInput): Pick<GlassCardProps, 'foot' | 'large'> {
  const { accounts, monthEnd } = footParts(input);
  if (accounts === null && monthEnd === null) return {};
  const full = <BalanceFoot accounts={accounts} monthEnd={monthEnd} />;
  const brief = <BalanceFoot accounts={monthEnd === null ? accounts : null} monthEnd={monthEnd} />;
  return { foot: brief, large: { foot: full } };
}

function footParts({ ledger, forecast, today }: SummaryInput): FootParts {
  const accounts = budgetAccounts(ledger);
  const monthEnd = forecast === null ? null : monthEndBalance(forecast.timeline, monthOf(today));
  return { accounts: accounts.length >= MIN_ACCOUNTS_TO_SPLIT ? accounts : null, monthEnd };
}
