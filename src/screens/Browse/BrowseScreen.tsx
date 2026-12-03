import { Page } from '../../ui/Page/Page';
import { AccountsSection } from './AccountsSection';
import { CategoriesSections } from './CategoriesSections';

export function BrowseScreen(): React.JSX.Element {
  return (
    <Page title="Обзор">
      <AccountsSection />
      <CategoriesSections />
    </Page>
  );
}
