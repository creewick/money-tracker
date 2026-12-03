import { plural } from '../domain/format/plural';
import type { Statement } from '../domain/statement/Statement';

const OPERATIONS = ['операцию', 'операции', 'операций'] as const;

export function savingMessage(statement: Statement): string {
  if (statement.kind === 'deposit') return 'Сохраняю выписку депозита…';
  const count = statement.operations.length;
  return `Сохраняю ${String(count)} ${plural(count, OPERATIONS)}…`;
}
