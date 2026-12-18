import type { SearchChip } from '../../domain/search/SearchChip';
import type { YearData } from '../Year/YearData';

export function searchAction({ open }: YearData, chips: readonly SearchChip[]): () => void {
  return () => {
    open({ name: 'search', chips });
  };
}
