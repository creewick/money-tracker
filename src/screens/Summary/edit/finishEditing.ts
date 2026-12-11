import { hiddenToEnd } from '../../../domain/summaryLayout/hiddenToEnd';
import { updateSummaryLayout } from '../../../state/updateSummaryLayout';

export function finishEditing(ids: readonly string[]): void {
  updateSummaryLayout((layout) => hiddenToEnd(layout, ids));
}
