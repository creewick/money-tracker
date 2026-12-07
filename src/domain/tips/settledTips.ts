import type { TipFacts } from './TipFacts';
import type { TipId } from './TipId';

export function settledTips({ accounts, operations, unsorted }: TipFacts): TipId[] {
  const upload: TipId[] = accounts > 0 ? ['upload'] : [];
  const sorted: TipId[] = operations > 0 && unsorted === 0 ? ['unsorted'] : [];
  return [...upload, ...sorted];
}
