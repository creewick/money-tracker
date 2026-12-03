import { Page } from '../../ui/Page/Page';
import { CategoriesContent } from './CategoriesContent';

export function CategoriesScreen(): React.JSX.Element {
  return (
    <Page title="Категории">
      <CategoriesContent />
    </Page>
  );
}
