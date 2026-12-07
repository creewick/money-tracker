import { plural } from '../format/plural';
import { bindShortWords } from '../overview/bindShortWords';

const OPERATIONS = ['операцию', 'операции', 'операций'] as const;

export function unsortedTipText(count: number): string {
  const found = `${String(count)} ${plural(count, OPERATIONS)}`;
  return bindShortWords(
    `Выписка автоматически была разобрана на категории. Не смогли распознать ${found}.`,
  );
}
