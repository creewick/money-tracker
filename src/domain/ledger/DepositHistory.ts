import type { DatedValue } from '../dates/DatedValue';

export type DepositHistory = {
  balances: readonly DatedValue[];
  interest: readonly DatedValue[];
  topUps?: readonly DatedValue[];
};
