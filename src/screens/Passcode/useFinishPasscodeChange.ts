import { useNavigation } from '../../app/useNavigation';
import { hapticNotify } from '../../telegram/hapticNotify';
import { showToast } from '../../ui/Toast/showToast';
import { saveNewPasscode } from './saveNewPasscode';

export function useFinishPasscodeChange(): (code: string) => Promise<void> {
  const { back } = useNavigation();
  return async (code) => {
    if (!(await saveNewPasscode(code))) return;
    hapticNotify('success');
    showToast('Код-пароль изменён');
    back();
  };
}
