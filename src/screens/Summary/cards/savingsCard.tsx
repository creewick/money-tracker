import { Bars } from '../../../charts/Bars';
import { monthOf } from '../../../domain/dates/monthOf';
import { depositMonthEnds } from '../../../domain/summary/depositMonthEnds';
import type { GlassCardProps } from '../../../ui/GlassCard/GlassCardProps';
import { CARD_HUES } from './CARD_HUES';
import { SavingsValue } from './SavingsValue';
import type { SummaryInput } from './SummaryInput';

const MONTHS_SHOWN = 7;
const SAVINGS_LOOK = { title: 'Накопления', hue: CARD_HUES.savings, artShape: 'wide' } as const;

export function savingsCard({ ledger, today }: SummaryInput): GlassCardProps | null {
  if (!ledger.accounts.some((account) => account.kind === 'deposit')) return null;
  const ends = depositMonthEnds(ledger, monthOf(today), MONTHS_SHOWN);
  const art = <Bars values={ends} tone="saving" />;
  return { ...SAVINGS_LOOK, children: <SavingsValue ends={ends} />, art };
}
