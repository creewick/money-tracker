import type { SearchQuery } from '../../domain/search/SearchQuery';
import { Placeholder } from '../../ui/Placeholder/Placeholder';
import { FoundOperations } from './FoundOperations';
import { HintSections } from './HintSections';
import { useSearchResults } from './useSearchResults';

export function SearchResults({ query }: { query: SearchQuery }): React.JSX.Element {
  const { groups, records } = useSearchResults(query);
  if (groups.length + records.length === 0) return <Placeholder text="Ничего не нашлось" />;
  return (
    <>
      <HintSections groups={groups} />
      <FoundOperations key={JSON.stringify(query)} records={records} />
    </>
  );
}
