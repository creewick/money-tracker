import { AccountScreen } from '../screens/Account/AccountScreen';
import { CategoryScreen } from '../screens/Category/CategoryScreen';
import { SearchScreen } from '../screens/Search/SearchScreen';
import type { Screen } from './Screen';
import { ScreenViewMore } from './ScreenViewMore';

export function ScreenView({ screen }: { screen: Screen }): React.JSX.Element {
  if (screen.name === 'category') return <CategoryScreen categoryId={screen.categoryId} />;
  if (screen.name === 'search') return <SearchScreen chips={screen.chips} />;
  if (screen.name === 'account') return <AccountScreen accountId={screen.accountId} />;
  return <ScreenViewMore screen={screen} />;
}
