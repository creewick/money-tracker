import type { Screen } from '../../../app/Screen';
import type { Category } from '../../../domain/categories/Category';
import type { Ledger } from '../../../domain/summary/Ledger';

export type SummaryInput = {
  ledger: Ledger;
  today: string;
  categories: readonly Category[];
  open: (screen: Screen) => void;
};
