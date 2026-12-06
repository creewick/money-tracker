import type { Column } from './Column';
import type { ColumnStarts } from './ColumnStarts';

export function columnAt(x: number, starts: ColumnStarts): Column {
  if (x < starts.amount) return 'date';
  if (x < starts.currency) return 'amount';
  if (x < starts.operation) return 'currency';
  return x < starts.details ? 'operation' : 'details';
}
