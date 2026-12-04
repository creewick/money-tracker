import type { StatementOperation } from '../statement/StatementOperation';
import type { Category } from './Category';
import type { CategoryKind } from './CategoryKind';
import { categoryOf } from './categoryOf';

export function operationKind(
  operation: StatementOperation,
  categories: readonly Category[],
): CategoryKind | undefined {
  const id = categoryOf(operation, categories);
  return categories.find((category) => category.id === id)?.kind;
}
