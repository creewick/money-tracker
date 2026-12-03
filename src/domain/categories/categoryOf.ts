import type { StatementOperation } from '../statement/StatementOperation';
import type { Category } from './Category';
import { categorizeOperation } from './categorizeOperation';
import { resolveCategoryId } from './resolveCategoryId';

export function categoryOf(operation: StatementOperation, categories: readonly Category[]): string {
  return resolveCategoryId(operation.category ?? categorizeOperation(operation), categories);
}
