import { errorMessage } from '../../state/errorMessage';
import { resetForgottenPasscode } from '../../state/lock/resetForgottenPasscode';
import { confirmEveryStep } from '../../telegram/confirmEveryStep';
import { showToast } from '../../ui/Toast/showToast';

const WARNINGS = [
  'Код-пароль нельзя восстановить: без него данные не расшифровать. Удалить все данные и задать новый код?',
  'ВСЕ СЧЕТА И ОПЕРАЦИИ БУДУТ УДАЛЕНЫ. Точно продолжить?',
  'ЭТО ДЕЙСТВИЕ НЕЛЬЗЯ ОТМЕНИТЬ. ДАННЫЕ ПРОПАДУТ НАВСЕГДА. УДАЛИТЬ?',
];

export async function confirmForgottenPasscode(): Promise<void> {
  if (!(await confirmEveryStep(WARNINGS))) return;
  try {
    await resetForgottenPasscode();
  } catch (error) {
    showToast(`Не удалось удалить данные: ${errorMessage(error)}`);
  }
}
