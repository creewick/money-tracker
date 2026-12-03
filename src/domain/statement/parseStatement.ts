import { groupIntoLines } from './groupIntoLines';
import type { Statement } from './Statement';
import { StatementError } from './StatementError';
import { STATEMENT_PARSERS } from './STATEMENT_PARSERS';
import type { TextItem } from './TextItem';

export function parseStatement(items: readonly TextItem[]): Statement {
  const lines = groupIntoLines(items);
  const text = lines.map((line) => line.text).join('\n');
  const parser = STATEMENT_PARSERS.find((candidate) => candidate.recognizes(text));
  if (parser === undefined)
    throw new StatementError('Не узнал выписку: поддерживаются Kaspi Gold и депозиты Kaspi');
  return parser.parse(lines, text);
}
