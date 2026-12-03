import type { SearchSession } from '../../state/SearchSession';
import { Placeholder } from '../../ui/Placeholder/Placeholder';
import { FoundOperations } from './FoundOperations';
import { HintSections } from './HintSections';
import { useSearchResults } from './useSearchResults';

export function SearchResults({ search }: { search: SearchSession }): React.JSX.Element {
  const { groups, records } = useSearchResults(search.query);
  if (groups.length + records.length === 0) return <Placeholder text="Ничего не нашлось" />;
  return (
    <>
      <HintSections groups={groups} onAdd={search.actions.add} />
      <FoundOperations key={JSON.stringify(search.query)} records={records} />
    </>
  );
}
