import { confirmAction } from './confirmAction';
import { hapticNotify } from './hapticNotify';

export async function confirmEveryStep(questions: readonly string[]): Promise<boolean> {
  for (const question of questions) {
    hapticNotify('warning');
    if (!(await confirmAction(question))) return false;
  }
  return true;
}
