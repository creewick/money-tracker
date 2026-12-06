import type { TextLine } from '../../TextLine';

export function headerX(line: TextLine, word: string): number | null {
  return line.items.find((item) => item.text.trim() === word)?.x ?? null;
}
