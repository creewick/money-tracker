import { freedomCardParser } from './freedom/card/freedomCardParser';
import { freedomDepositParser } from './freedom/deposit/freedomDepositParser';
import { kaspiCardParser } from './kaspi/card/kaspiCardParser';
import { kaspiDepositParser } from './kaspi/deposit/kaspiDepositParser';
import type { StatementParser } from './StatementParser';

export const STATEMENT_PARSERS: readonly StatementParser[] = [
  kaspiCardParser,
  kaspiDepositParser,
  freedomCardParser,
  freedomDepositParser,
];
