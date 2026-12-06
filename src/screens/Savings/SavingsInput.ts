import type { Category } from '../../domain/categories/Category';
import type { Ledger } from '../../domain/summary/Ledger';

export type SavingsInput = { ledger: Ledger; categories: readonly Category[]; today: string };
