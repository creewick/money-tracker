import type { SearchQuery } from '../../domain/search/SearchQuery';

export type SearchFieldProps = {
  query: SearchQuery;
  onType: (text: string) => void;
  onRemove: (id: string) => void;
  onClear: () => void;
};
