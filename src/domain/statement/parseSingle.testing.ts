import { parseStatements } from './parseStatements';
import type { Statement } from './Statement';
import type { TextItem } from './TextItem';

export function parseSingle(items: readonly TextItem[]): Statement {
  const [statement, ...rest] = parseStatements(items);
  if (statement === undefined || rest.length > 0) throw new Error('expected one statement');
  return statement;
}
