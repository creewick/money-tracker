import type { Screen } from '../../app/Screen';
import type { Purchase } from '../../domain/trends/Purchase';

export function bigPurchaseScreen({ record }: Purchase): Screen {
  return { name: 'operation', accountId: record.accountId, operationKey: record.operation.key };
}
