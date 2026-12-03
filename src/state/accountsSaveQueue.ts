import { showToast } from '../ui/Toast/showToast';
import { errorMessage } from './errorMessage';
import { LatestQueue } from './LatestQueue';

export const accountsSaveQueue = new LatestQueue((error) => {
  showToast(`Не удалось сохранить счета: ${errorMessage(error)}`);
});
