import type { SearchSession } from '../../state/SearchSession';
import { Placeholder } from '../../ui/Placeholder/Placeholder';
import { ChartsSection } from './ChartsSection';
import { FoundOperations } from './FoundOperations';
import { foundCharts } from './foundCharts';
import { HintSections } from './HintSections';
import { useSearchResults } from './useSearchResults';

export function SearchResults({ search }: { search: SearchSession }): React.JSX.Element {
  const { groups, records } = useSearchResults(search.query);
  const charts = foundCharts(search.query.text);
  if (groups.length + records.length + charts.length === 0)
    return <Placeholder text="Ничего не нашлось" />;
  const hints = <HintSections key="h" groups={groups} onAdd={search.actions.add} />;
  const found = <FoundOperations key={JSON.stringify(search.query)} records={records} />;
  return <>{[<ChartsSection key="c" pages={charts} />, hints, found]}</>;
}
