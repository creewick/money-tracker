import { addDays } from '../dates/addDays';
import { formatDayMonth } from '../format/formatDayMonth';
import { NBSP } from '../format/NBSP';
import { plural } from '../format/plural';
import type { OperationsState } from './OperationsState';

const OPERATIONS = ['операция', 'операции', 'операций'] as const;

export function operationsVerdict(state: OperationsState): string {
  if (state.kind === 'empty') return 'Загрузите выписку по карте';
  if (state.kind === 'stale') return uploadFrom(state.lastStatement);
  if (state.kind === 'sorted') return 'Все операции разобраны';
  return `Разобрать: ${String(state.count)} ${plural(state.count, OPERATIONS)}`;
}

function uploadFrom(lastStatement: string): string {
  return `Загрузите выписку с${NBSP}${formatDayMonth(addDays(lastStatement, 1))}`;
}
