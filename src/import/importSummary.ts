import { formatDayMonth } from '../domain/format/formatDayMonth';
import { formatMoney } from '../domain/format/formatMoney';
import { plural } from '../domain/format/plural';
import type { ImportResult } from './ImportResult';

const OPERATIONS = ['операция', 'операции', 'операций'] as const;

export function importSummary({ account, statement, added }: ImportResult): string {
  if (statement.kind === 'deposit') {
    return `${account.name}: ${formatMoney(statement.closing)} на ${formatDayMonth(statement.to)}`;
  }
  const count = statement.operations.length;
  const period = `${formatDayMonth(statement.from)} – ${formatDayMonth(statement.to)}`;
  return `${account.name}, ${period}: ${String(count)} ${plural(count, OPERATIONS)}, новых ${String(added)}`;
}
