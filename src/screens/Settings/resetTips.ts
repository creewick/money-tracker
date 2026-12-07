import { updateClosedTips } from '../../state/updateClosedTips';
import { hapticNotify } from '../../telegram/hapticNotify';
import { showToast } from '../../ui/Toast/showToast';

export function resetTips(): void {
  updateClosedTips([]);
  hapticNotify('success');
  showToast('Подсказки появятся снова');
}
