import { searchActions } from './searchActions';
import type { SearchSession } from './SearchSession';
import { searchState } from './searchState';
import { useValueStore } from './useValueStore';

export function useBrowseSearch(): SearchSession {
  return { query: useValueStore(searchState), actions: searchActions };
}
