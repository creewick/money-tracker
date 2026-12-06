import type { StatementParser } from '../../StatementParser';
import { FREEDOM_PATTERNS } from '../FREEDOM_PATTERNS';
import { isFreedomStatement } from '../isFreedomStatement';
import { parseFreedomCard } from './parseFreedomCard';
import { splitIntoCards } from './splitIntoCards';

export const freedomCardParser: StatementParser = {
  recognizes: (text) => isFreedomStatement(text) && FREEDOM_PATTERNS.cardTitle.test(text),
  parse: (lines) => splitIntoCards(lines).map(parseFreedomCard),
};
