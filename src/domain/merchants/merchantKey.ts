import type { StatementOperation } from '../statement/StatementOperation';
import { normalizeMerchant } from './normalizeMerchant';

export function merchantKey({ type, merchant }: StatementOperation): string {
  return `${type}:${normalizeMerchant(merchant)}`;
}
