import type { TextLine } from '../../TextLine';
import type { ColumnStarts } from './ColumnStarts';
import { HEADER_WORDS } from './HEADER_WORDS';
import { headerX } from './headerX';

const AMOUNT_REACH = 70;
const CELL_INSET = 15;
const DETAILS_REACH = 80;

export function columnStartsOf(header: TextLine): ColumnStarts {
  const x = (word: string): number => headerX(header, word) ?? 0;
  return {
    amount: x(HEADER_WORDS.amount) - AMOUNT_REACH,
    currency: x(HEADER_WORDS.currency) - CELL_INSET,
    operation: x(HEADER_WORDS.operation) - CELL_INSET,
    details: x(HEADER_WORDS.details) - DETAILS_REACH,
  };
}
