import { searchActions } from '../../state/searchActions';
import { useSearch } from '../../state/useSearch';
import { SearchField } from '../../ui/SearchField/SearchField';

const clearSearch = (): void => {
  searchActions.replace([]);
};

export function BrowseSearchField(): React.JSX.Element {
  const query = useSearch();
  const handlers = { onType: searchActions.type, onRemove: searchActions.remove };
  return <SearchField query={query} {...handlers} onClear={clearSearch} />;
}
