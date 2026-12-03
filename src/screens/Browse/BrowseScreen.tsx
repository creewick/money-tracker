import { Page } from '../../ui/Page/Page';
import { AccountsSection } from './AccountsSection';

export function BrowseScreen(): React.JSX.Element {
  return (
    <Page title="Обзор">
      <AccountsSection />
    </Page>
  );
}
