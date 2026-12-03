import type { SearchSession } from '../../state/SearchSession';
import { BrowseSections } from './BrowseSections';
import { SearchResults } from './SearchResults';

export function BrowseBody({ search }: { search: SearchSession }): React.JSX.Element {
  const searching = search.query.text.trim() !== '' || search.query.chips.length > 0;
  return searching ? <SearchResults search={search} /> : <BrowseSections />;
}
