import { errorMessage } from '../../state/errorMessage';
import { eraseAppData } from '../../state/lock/eraseAppData';
import { confirmEveryStep } from '../../telegram/confirmEveryStep';
import { hapticNotify } from '../../telegram/hapticNotify';
import { showToast } from '../../ui/Toast/showToast';

const WARNINGS = [
  'Удалить все счета, операции, категории и платежи? Код-пароль останется.',
  'ВСЕ СЧЕТА И ОПЕРАЦИИ БУДУТ УДАЛЕНЫ. Точно продолжить?',
  'ЭТО ДЕЙСТВИЕ НЕЛЬЗЯ ОТМЕНИТЬ. ДАННЫЕ ПРОПАДУТ НАВСЕГДА. УДАЛИТЬ?',
];

export async function confirmAndEraseData(): Promise<void> {
  if (!(await confirmEveryStep(WARNINGS))) return;
  try {
    await eraseAppData();
    hapticNotify('success');
    showToast('Все данные удалены');
  } catch (error) {
    showToast(`Не удалось удалить данные: ${errorMessage(error)}`);
  }
}
