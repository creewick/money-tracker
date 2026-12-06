import type { TextLine } from '../../TextLine';
import { FREEDOM_PATTERNS } from '../FREEDOM_PATTERNS';

export function splitIntoCards(lines: readonly TextLine[]): readonly (readonly TextLine[])[] {
  return lines.reduce<TextLine[][]>((cards, line) => {
    if (FREEDOM_PATTERNS.cardTitle.test(line.text)) return [...cards, [line]];
    cards.at(-1)?.push(line);
    return cards;
  }, []);
}
