import { showToast } from '../ui/Toast/showToast';
import { errorMessage } from './errorMessage';
import { LatestQueue } from './LatestQueue';

export const overridesSaveQueue = new LatestQueue((error) => {
  showToast(`Не удалось сохранить изменения операций: ${errorMessage(error)}`);
});
