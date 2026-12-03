import { useBrowseSearch } from '../../state/useBrowseSearch';
import { Page } from '../../ui/Page/Page';
import { BrowseBody } from './BrowseBody';
import { SearchFieldFor } from './SearchFieldFor';

export function BrowseScreen(): React.JSX.Element {
  const search = useBrowseSearch();
  return (
    <Page title="Обзор" accessory={<SearchFieldFor search={search} />}>
      <BrowseBody search={search} />
    </Page>
  );
}
