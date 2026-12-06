import { groupIntoLines } from './groupIntoLines';
import type { Statement } from './Statement';
import { StatementError } from './StatementError';
import { STATEMENT_PARSERS } from './STATEMENT_PARSERS';
import type { TextItem } from './TextItem';

export function parseStatements(items: readonly TextItem[]): readonly Statement[] {
  const lines = groupIntoLines(items);
  const text = lines.map((line) => line.text).join('\n');
  const parser = STATEMENT_PARSERS.find((candidate) => candidate.recognizes(text));
  if (parser === undefined) throw new StatementError(UNKNOWN_DOCUMENT);
  const statements = parser.parse(lines, text);
  if (statements.length === 0) throw new StatementError(UNKNOWN_DOCUMENT);
  return statements;
}

const UNKNOWN_DOCUMENT =
  'Не узнал выписку: поддерживаются Kaspi Gold, депозиты Kaspi и карты Фридом Банка';
