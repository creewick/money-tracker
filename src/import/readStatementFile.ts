import type { Statement } from '../domain/statement/Statement';
import { parseStatement } from '../domain/statement/parseStatement';
import { readPdfTextItems } from './readPdfTextItems';

export async function readStatementFile(file: File): Promise<Statement> {
  return parseStatement(await readPdfTextItems(file));
}
