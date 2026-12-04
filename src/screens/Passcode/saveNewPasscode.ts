import { errorMessage } from '../../state/errorMessage';
import { setPasscode } from '../../state/lock/setPasscode';
import { showToast } from '../../ui/Toast/showToast';

export async function saveNewPasscode(code: string): Promise<boolean> {
  try {
    await setPasscode(code);
    return true;
  } catch (error) {
    showToast(`Не удалось сохранить код: ${errorMessage(error)}`);
    return false;
  }
}
