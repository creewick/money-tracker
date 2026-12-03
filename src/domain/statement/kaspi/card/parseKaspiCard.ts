import type { CardStatement } from '../../CardStatement';
import { assignOperationKeys } from '../../assignOperationKeys';
import { findFirst } from '../../findFirst';
import type { TextLine } from '../../TextLine';
import { KASPI_PATTERNS } from '../KASPI_PATTERNS';
import { parsePeriod } from '../parsePeriod';
import { findTable } from './findTable';
import { foldRows } from './foldRows';
import { openingAndClosing } from './openingAndClosing';
import { parseAvailable } from './parseAvailable';
import { splitRow } from './splitRow';
import { summaryLines } from './summaryLines';
import { toUnkeyedOperation } from './toUnkeyedOperation';

export function parseKaspiCard(lines: readonly TextLine[], text: string): CardStatement {
  const period = parsePeriod(text);
  const table = findTable(lines);
  const rows = table === null ? [] : table.rows.map((line) => splitRow(line, table.columns));
  const operations = assignOperationKeys(foldRows(rows).map(toUnkeyedOperation));
  const bounds = openingAndClosing(parseAvailable(summaryLines(lines)), period);
  const iban = findFirst(KASPI_PATTERNS.iban, text);
  return { kind: 'card', bank: 'kaspi', iban, ...period, ...bounds, operations };
}
