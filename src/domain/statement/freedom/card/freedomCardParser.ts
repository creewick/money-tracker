import type { CardStatement } from '../../CardStatement';
import type { StatementParser } from '../../StatementParser';
import { FREEDOM_PATTERNS } from '../FREEDOM_PATTERNS';
import { isFreedomStatement } from '../isFreedomStatement';
import { findDollarRate } from './findDollarRate';
import { parseFreedomCard } from './parseFreedomCard';
import { splitIntoCards } from './splitIntoCards';

export const freedomCardParser: StatementParser = {
  recognizes: (text) => isFreedomStatement(text) && FREEDOM_PATTERNS.cardTitle.test(text),
  parse: (lines) => parseCards(splitIntoCards(lines)),
};

function parseCards(cards: ReturnType<typeof splitIntoCards>): CardStatement[] {
  const rate = findDollarRate(cards);
  return cards.map((lines) => parseFreedomCard(lines, rate));
}
