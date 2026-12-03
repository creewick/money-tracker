import { useState } from 'react';
import type { SearchChip } from '../domain/search/SearchChip';
import type { SearchQuery } from '../domain/search/SearchQuery';
import { createSearchCommands } from './createSearchCommands';
import { createValueStore } from './createValueStore';
import type { SearchSession } from './SearchSession';
import { useValueStore } from './useValueStore';

export function useLocalSearch(chips: readonly SearchChip[]): SearchSession {
  const [store] = useState(() => createValueStore<SearchQuery>({ text: '', chips }));
  const [actions] = useState(() => createSearchCommands(store));
  return { query: useValueStore(store), actions };
}
