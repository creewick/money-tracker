import type { TextLine } from '../../TextLine';
import { HEADER_WORDS } from './HEADER_WORDS';
import { headerX } from './headerX';

export function isTableHeader(line: TextLine): boolean {
  return Object.values(HEADER_WORDS).every((word) => headerX(line, word) !== null);
}
