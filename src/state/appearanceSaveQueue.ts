import { showToast } from '../ui/Toast/showToast';
import { errorMessage } from './errorMessage';
import { LatestQueue } from './LatestQueue';

export const appearanceSaveQueue = new LatestQueue((error) => {
  showToast(`Не удалось сохранить внешний вид: ${errorMessage(error)}`);
});
