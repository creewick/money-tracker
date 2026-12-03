import { useOpenScreen } from '../../app/useOpenScreen';
import type { OperationRecord } from '../../domain/search/OperationRecord';

export function useOpenOperation({ accountId, operation }: OperationRecord): () => void {
  return useOpenScreen({ name: 'operation', accountId, operationKey: operation.key });
}
