import { showToast } from '../ui/Toast/showToast';
import { errorMessage } from './errorMessage';
import { LatestQueue } from './LatestQueue';

export const summaryLayoutSaveQueue = new LatestQueue((error) => {
  showToast(`Не удалось сохранить настройки сводки: ${errorMessage(error)}`);
});
