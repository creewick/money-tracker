import { plural } from '../format/plural';
import { bindShortWords } from '../overview/bindShortWords';

const OPERATIONS = [
  'повторяющуюся операцию',
  'повторяющиеся операции',
  'повторяющихся операций',
] as const;

export function recurringTipText(count: number): string {
  const found = `${String(count)} ${plural(count, OPERATIONS)}`;
  return bindShortWords(`Нашли ${found} по выписке. Удалите лишние или добавьте свои.`);
}
