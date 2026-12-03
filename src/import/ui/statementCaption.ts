import { formatDayMonth } from '../../domain/format/formatDayMonth';
import type { Statement } from '../../domain/statement/Statement';

export function statementCaption(statement: Statement): string {
  const period = `${formatDayMonth(statement.from)} – ${formatDayMonth(statement.to)}`;
  if (statement.kind === 'card') return `Выписка по карте, ${period}`;
  return `Выписка по депозиту ${statement.contract ?? ''}, ${period}`;
}
