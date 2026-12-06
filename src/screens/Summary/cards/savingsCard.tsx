import { bindScreen } from '../../../app/bindScreen';
import { monthOf } from '../../../domain/dates/monthOf';
import { depositMonthEnds } from '../../../domain/summary/depositMonthEnds';
import type { GlassCardProps } from '../../../ui/GlassCard/GlassCardProps';
import { CARD_HUES } from './CARD_HUES';
import { savingsCardParts } from './savingsCardParts';
import type { SummaryInput } from './SummaryInput';

const MONTHS_SHOWN = 7;
const SAVINGS_LOOK = { title: 'Накопления', hue: CARD_HUES.savings, artShape: 'wide' } as const;

export function savingsCard(input: SummaryInput): GlassCardProps | null {
  const { ledger, today } = input;
  if (!ledger.accounts.some((account) => account.kind === 'deposit')) return null;
  const ends = depositMonthEnds(ledger, monthOf(today), MONTHS_SHOWN);
  const onOpen = bindScreen(input.open, { name: 'savings' });
  return { ...SAVINGS_LOOK, ...savingsCardParts(input, ends), onOpen };
}
