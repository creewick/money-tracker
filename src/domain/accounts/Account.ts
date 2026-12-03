import type { BankId } from '../banks/BankId';
import type { DatedValue } from '../dates/DatedValue';
import type { PaletteColorId } from '../palette/PaletteColorId';
import type { AccountIcon } from './AccountIcon';
import type { AccountKind } from './AccountKind';

export type Account = {
  id: string;
  kind: AccountKind;
  bank: BankId;
  name: string;
  identifier: string | null;
  inBudget: boolean;
  color: PaletteColorId;
  icon: AccountIcon;
  balance: DatedValue | null;
};
