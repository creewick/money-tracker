import { useOpenTab } from '../../app/useOpenTab';
import type { GlassCardProps } from '../../ui/GlassCard/GlassCardProps';
import { emptySummaryCard } from './cards/emptySummaryCard';
import { LOADING_CARDS } from './cards/LOADING_CARDS';
import { summaryCards } from './cards/summaryCards';
import { useSummaryInput } from './useSummaryInput';

export function useSummaryCards(): readonly GlassCardProps[] {
  const input = useSummaryInput();
  const openBrowse = useOpenTab('browse');
  if (input === null) return LOADING_CARDS;
  if (input.ledger.accounts.length === 0) return [emptySummaryCard(openBrowse)];
  return summaryCards(input);
}
