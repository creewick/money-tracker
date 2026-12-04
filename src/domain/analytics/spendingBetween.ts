import { spentByCategory } from '../categories/spentByCategory';
import type { DateSpan } from './DateSpan';
import type { SpendingInput } from './SpendingInput';

export function spendingBetween(input: SpendingInput, span: DateSpan): Map<string, number> {
  const inSpan = input.operations.filter((o) => o.date >= span.from && o.date <= span.to);
  return spentByCategory(inSpan, input.categories);
}
