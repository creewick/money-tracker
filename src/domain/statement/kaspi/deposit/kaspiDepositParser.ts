import type { StatementParser } from '../../StatementParser';
import { isKaspiStatement } from '../isKaspiStatement';
import { KASPI_DEPOSIT_PATTERNS } from './KASPI_DEPOSIT_PATTERNS';
import { parseKaspiDeposit } from './parseKaspiDeposit';

export const kaspiDepositParser: StatementParser = {
  recognizes: (text) => isKaspiStatement(text) && KASPI_DEPOSIT_PATTERNS.marker.test(text),
  parse: (lines, text) => [parseKaspiDeposit(lines, text)],
};
