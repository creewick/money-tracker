import type { BankId } from '../banks/BankId';
import type { StatementOperation } from './StatementOperation';
import type { StatementPeriod } from './StatementPeriod';

export type CardStatement = StatementPeriod & {
  kind: 'card';
  bank: BankId;
  iban: string | null;
  opening: number | null;
  closing: number | null;
  operations: readonly StatementOperation[];
};
