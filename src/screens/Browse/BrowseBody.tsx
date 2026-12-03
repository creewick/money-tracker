import { useSearch } from '../../state/useSearch';
import { BrowseSections } from './BrowseSections';
import { SearchResults } from './SearchResults';

export function BrowseBody(): React.JSX.Element {
  const query = useSearch();
  const searching = query.text.trim() !== '' || query.chips.length > 0;
  return searching ? <SearchResults query={query} /> : <BrowseSections />;
}
