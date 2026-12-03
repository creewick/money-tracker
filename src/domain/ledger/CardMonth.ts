import type { DatedValue } from '../dates/DatedValue';
import type { StatementOperation } from '../statement/StatementOperation';
import type { StatementSource } from './StatementSource';

export type CardMonth = {
  operations: readonly StatementOperation[];
  balances: readonly DatedValue[];
  sources: readonly StatementSource[];
};
