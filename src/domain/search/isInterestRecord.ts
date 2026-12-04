import { INTEREST_KEY_PREFIX } from './INTEREST_KEY_PREFIX';
import type { OperationRecord } from './OperationRecord';

/** Проценты депозита: операция самого приложения, а не строка выписки. */
export function isInterestRecord(record: OperationRecord): boolean {
  return record.operation.key.startsWith(INTEREST_KEY_PREFIX);
}
