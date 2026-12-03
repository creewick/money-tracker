import type { SearchQuery } from '../domain/search/SearchQuery';
import type { SearchCommands } from './SearchCommands';

export type SearchSession = { query: SearchQuery; actions: SearchCommands };
