import type { SearchChip } from '../../domain/search/SearchChip';
import { useLocalSearch } from '../../state/useLocalSearch';
import { Page } from '../../ui/Page/Page';
import { SearchFieldFor } from '../Browse/SearchFieldFor';
import { SearchResults } from '../Browse/SearchResults';

export function SearchScreen({ chips }: { chips: readonly SearchChip[] }): React.JSX.Element {
  const search = useLocalSearch(chips);
  return (
    <Page title="Поиск" accessory={<SearchFieldFor search={search} />}>
      <SearchResults search={search} />
    </Page>
  );
}
