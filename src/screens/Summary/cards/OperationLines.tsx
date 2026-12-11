import type { Category } from '../../../domain/categories/Category';
import type { StatementOperation } from '../../../domain/statement/StatementOperation';
import { OperationLine } from './OperationLine';

type Props = {
  operations: readonly StatementOperation[];
  categories: readonly Category[];
  count: number;
};

export function OperationLines({ operations, categories, count }: Props): React.JSX.Element {
  const lines = operations
    .slice(0, count)
    .map((operation, index) => (
      <OperationLine key={`${operation.key}:${String(index)}`} {...{ operation, categories }} />
    ));
  return <>{lines}</>;
}
