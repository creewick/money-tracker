import type { DebtBalance } from './DebtBalance';

export type DebtSides = { youOwe: DebtBalance[]; owedToYou: DebtBalance[] };
