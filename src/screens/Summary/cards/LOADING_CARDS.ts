import type { GlassCardProps } from '../../../ui/GlassCard/GlassCardProps';
import { CARD_HUES } from './CARD_HUES';

export const LOADING_CARDS: readonly GlassCardProps[] = [
  { title: 'Баланс', hue: CARD_HUES.balance },
  { title: 'Операции', hue: CARD_HUES.operations },
  { title: 'Доходы и расходы', hue: CARD_HUES.incomeExpense },
];
