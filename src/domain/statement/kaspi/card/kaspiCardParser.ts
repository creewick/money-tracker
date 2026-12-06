import type { StatementParser } from '../../StatementParser';
import { KASPI_DEPOSIT_PATTERNS } from '../deposit/KASPI_DEPOSIT_PATTERNS';
import { isKaspiStatement } from '../isKaspiStatement';
import { parseKaspiCard } from './parseKaspiCard';

export const kaspiCardParser: StatementParser = {
  recognizes: (text) => isKaspiStatement(text) && !KASPI_DEPOSIT_PATTERNS.marker.test(text),
  parse: (lines, text) => [parseKaspiCard(lines, text)],
};
