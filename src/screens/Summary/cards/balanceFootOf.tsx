import { monthEndBalance } from '../../../domain/balance/monthEndBalance';
import { monthOf } from '../../../domain/dates/monthOf';
import { budgetAccounts } from '../../../domain/summary/budgetAccounts';
import type { GlassCardProps } from '../../../ui/GlassCard/GlassCardProps';
import { BalanceFoot } from './BalanceFoot';
import type { SummaryInput } from './SummaryInput';

const MIN_ACCOUNTS_TO_SPLIT = 2;

export function balanceFootOf(input: SummaryInput): Pick<GlassCardProps, 'foot'> {
  const { ledger, forecast, today } = input;
  const accounts = budgetAccounts(ledger);
  const split = accounts.length >= MIN_ACCOUNTS_TO_SPLIT;
  const monthEnd = forecast === null ? null : monthEndBalance(forecast.timeline, monthOf(today));
  if (input.pastMonth || (!split && monthEnd === null)) return {};
  return { foot: <BalanceFoot accounts={split ? accounts : null} monthEnd={monthEnd} /> };
}
