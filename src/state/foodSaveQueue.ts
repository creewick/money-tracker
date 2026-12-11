import { showToast } from '../ui/Toast/showToast';
import { errorMessage } from './errorMessage';
import { LatestQueue } from './LatestQueue';

export const foodSaveQueue = new LatestQueue((error) => {
  showToast(`Не удалось сохранить настройки питания: ${errorMessage(error)}`);
});
