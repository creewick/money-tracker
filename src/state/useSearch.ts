import type { SearchQuery } from '../domain/search/SearchQuery';
import { searchState } from './searchState';
import { useValueStore } from './useValueStore';

export function useSearch(): SearchQuery {
  return useValueStore(searchState);
}
