import { confirmAction } from '../../telegram/confirmAction';
import { hapticNotify } from '../../telegram/hapticNotify';
import { EMPTY_SUMMARY_LAYOUT } from '../../domain/summaryLayout/EMPTY_SUMMARY_LAYOUT';
import { updateSummaryLayout } from '../../state/updateSummaryLayout';
import { showToast } from '../../ui/Toast/showToast';

const QUESTION = 'Вернуть порядок и показать все карточки Сводки?';

export async function resetSummaryLayout(): Promise<void> {
  if (!(await confirmAction(QUESTION))) return;
  updateSummaryLayout(() => EMPTY_SUMMARY_LAYOUT);
  hapticNotify('success');
  showToast('Раскладка Сводки сброшена');
}
