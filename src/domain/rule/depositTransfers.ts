import { monthOf } from '../dates/monthOf';
import type { StatementOperation } from '../statement/StatementOperation';
import { isOwnTransfer } from '../summary/isOwnTransfer';
import { DEPOSIT_TRANSFER } from './DEPOSIT_TRANSFER';

export function depositTransfers(
  operations: readonly StatementOperation[],
  month: string,
): StatementOperation[] {
  return operations.filter(
    (o) => monthOf(o.date) === month && isOwnTransfer(o) && DEPOSIT_TRANSFER.test(o.merchant),
  );
}
