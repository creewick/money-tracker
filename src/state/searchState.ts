import type { SearchQuery } from '../domain/search/SearchQuery';
import { createValueStore } from './createValueStore';

export const searchState = createValueStore<SearchQuery>({ text: '', chips: [] });
