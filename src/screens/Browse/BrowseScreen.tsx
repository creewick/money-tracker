import { useBrowseSearch } from '../../state/useBrowseSearch';
import { Page } from '../../ui/Page/Page';
import { BrowseBody } from './BrowseBody';
import { SearchRow } from './SearchRow';

export function BrowseScreen(): React.JSX.Element {
  const search = useBrowseSearch();
  return (
    <Page title="Обзор" accessory={<SearchRow search={search} />}>
      <BrowseBody search={search} />
    </Page>
  );
}
