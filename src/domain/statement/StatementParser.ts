import type { Statement } from './Statement';
import type { TextLine } from './TextLine';

export type StatementParser = {
  recognizes: (text: string) => boolean;
  parse: (lines: readonly TextLine[], text: string) => readonly Statement[];
};
