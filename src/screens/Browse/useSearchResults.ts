import type { HintGroup } from '../../domain/search/HintGroup';
import type { OperationRecord } from '../../domain/search/OperationRecord';
import type { SearchQuery } from '../../domain/search/SearchQuery';
import { useFoundRecords } from './useFoundRecords';
import { useSearchHints } from './useSearchHints';

type SearchResults = { groups: HintGroup[]; records: OperationRecord[] };

export function useSearchResults(query: SearchQuery): SearchResults {
  return { groups: useSearchHints(query.text), records: useFoundRecords(query) };
}
