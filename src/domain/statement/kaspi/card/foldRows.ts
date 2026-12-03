import { parseAmount } from '../parseAmount';
import { parseShortDate } from '../parseShortDate';
import type { RawOperation } from './RawOperation';
import type { RowCells } from './RowCells';
import { KASPI_CARD_PATTERNS } from './KASPI_CARD_PATTERNS';

type FoldState = { done: readonly RawOperation[]; current: RawOperation | null };

export function foldRows(rows: readonly RowCells[]): RawOperation[] {
  const { done, current } = rows.reduce<FoldState>(foldRow, { done: [], current: null });
  return current === null ? [...done] : [...done, current];
}

function foldRow(state: FoldState, cells: RowCells): FoldState {
  if (cells.date !== null) return { done: closeCurrent(state), current: startOperation(cells) };
  if (state.current === null || !cells.inTable) return state;
  return { ...state, current: continueOperation(state.current, cells) };
}

function closeCurrent({ done, current }: FoldState): readonly RawOperation[] {
  return current === null ? done : [...done, current];
}

function startOperation(cells: RowCells): RawOperation | null {
  const match = KASPI_CARD_PATTERNS.amount.exec(cells.middle);
  const [found, sign, digits] = match ?? [];
  if (cells.date === null || found === undefined || sign === undefined || digits === undefined) {
    return null;
  }
  const operation = cells.middle.replace(found, ' ').replace(/\s+/g, ' ').trim();
  const date = parseShortDate(cells.date);
  return { date, amount: parseAmount(sign, digits), operation, details: cells.details, notes: [] };
}

function continueOperation(current: RawOperation, cells: RowCells): RawOperation {
  const bracket = KASPI_CARD_PATTERNS.bracketNote.exec(cells.middle)?.[1];
  const notes = [...current.notes, bracket?.trim() ?? '', cells.details].filter((n) => n !== '');
  const extra = bracket === undefined ? cells.middle.trim() : '';
  const operation = extra === '' ? current.operation : `${current.operation} ${extra}`;
  return { ...current, operation, notes };
}
