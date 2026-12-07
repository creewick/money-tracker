import type { BankId } from '../banks/BankId';
import type { DatedValue } from '../dates/DatedValue';
import type { StatementPeriod } from './StatementPeriod';

export type DepositStatement = StatementPeriod & {
  kind: 'deposit';
  bank: BankId;
  iban: string | null;
  contract: string | null;
  opening: number;
  closing: number;
  balances: readonly DatedValue[];
  interest: readonly DatedValue[];
  topUps?: readonly DatedValue[];
};
