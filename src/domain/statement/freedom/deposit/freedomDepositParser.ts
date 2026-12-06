import type { StatementParser } from '../../StatementParser';
import { FREEDOM_PATTERNS } from '../FREEDOM_PATTERNS';
import { isFreedomStatement } from '../isFreedomStatement';
import { parseFreedomDeposit } from './parseFreedomDeposit';

export const freedomDepositParser: StatementParser = {
  recognizes: (text) => isFreedomStatement(text) && FREEDOM_PATTERNS.depositTitle.test(text),
  parse: (lines, text) => [parseFreedomDeposit(lines, text)],
};
