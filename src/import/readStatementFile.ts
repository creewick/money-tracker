import { parseStatement } from '../domain/statement/parseStatement';
import type { Statement } from '../domain/statement/Statement';
import { withTimeout } from '../state/withTimeout';
import { readPdfTextItems } from './readPdfTextItems';

const READ_LIMIT_MS = 60_000;

export async function readStatementFile(file: File): Promise<Statement> {
  const items = await withTimeout(
    readPdfTextItems(file),
    READ_LIMIT_MS,
    'PDF не прочитался за 60 с',
  );
  return parseStatement(items);
}
