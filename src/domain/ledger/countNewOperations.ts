import type { CardStatement } from '../statement/CardStatement';
import type { CardMonth } from './CardMonth';

export function countNewOperations(
  months: ReadonlyMap<string, CardMonth>,
  statement: CardStatement,
): number {
  const known = new Set(
    [...months.values()].flatMap((month) => month.operations.map((o) => o.key)),
  );
  return statement.operations.filter((operation) => !known.has(operation.key)).length;
}
