import { normalizeMerchant } from '../merchants/normalizeMerchant';
import type { StatementOperation } from '../statement/StatementOperation';

export function debtKey({ merchant }: StatementOperation): string {
  return normalizeMerchant(merchant);
}
