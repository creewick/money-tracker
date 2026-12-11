import { resizeCard } from '../../../domain/summaryLayout/resizeCard';
import type { CardSize } from '../../../domain/summaryLayout/CardSize';
import { updateSummaryLayout } from '../../../state/updateSummaryLayout';
import { hapticSelection } from '../../../telegram/hapticSelection';

export function applyCardSize(id: string, size: CardSize): void {
  hapticSelection();
  updateSummaryLayout((layout) => resizeCard(layout, id, size));
}
