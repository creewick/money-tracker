import { Page } from '../../ui/Page/Page';
import { BrowseBody } from './BrowseBody';
import { BrowseSearchField } from './BrowseSearchField';

export function BrowseScreen(): React.JSX.Element {
  return (
    <Page title="Обзор">
      <BrowseSearchField />
      <BrowseBody />
    </Page>
  );
}
