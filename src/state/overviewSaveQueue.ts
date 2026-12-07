import { showToast } from '../ui/Toast/showToast';
import { errorMessage } from './errorMessage';
import { LatestQueue } from './LatestQueue';

export const overviewSaveQueue = new LatestQueue((error) => {
  showToast(`Не удалось сохранить обзор: ${errorMessage(error)}`);
});
