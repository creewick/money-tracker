import type { Category } from '../../../domain/categories/Category';
import { categoryOf } from '../../../domain/categories/categoryOf';
import type { StatementOperation } from '../../../domain/statement/StatementOperation';
import { latestOperations } from '../../../domain/summary/latestOperations';
import { categoryLookup } from '../../../ui/categoryLookup';
import { IconChip } from '../../../ui/IconChip/IconChip';

type Props = {
  operations: readonly StatementOperation[];
  categories: readonly Category[];
  count: number;
};

export function OperationChips({ operations, categories, count }: Props): React.JSX.Element {
  const find = categoryLookup(categories);
  const chips = latestOperations(operations, count).map((operation) => {
    const { color, icon } = find(categoryOf(operation, categories));
    return <IconChip key={operation.key} color={color} icon={icon} solid large />;
  });
  return <>{chips.reverse()}</>;
}
