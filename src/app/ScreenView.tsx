import { AccountScreen } from '../screens/Account/AccountScreen';
import { CategoriesScreen } from '../screens/Categories/CategoriesScreen';
import { CategoryScreen } from '../screens/Category/CategoryScreen';
import { MerchantsScreen } from '../screens/Merchants/MerchantsScreen';
import { SearchScreen } from '../screens/Search/SearchScreen';
import type { Screen } from './Screen';

export function ScreenView({ screen }: { screen: Screen }): React.JSX.Element {
  if (screen.name === 'category') return <CategoryScreen categoryId={screen.categoryId} />;
  if (screen.name === 'categories') return <CategoriesScreen />;
  if (screen.name === 'merchants') return <MerchantsScreen />;
  if (screen.name === 'search') return <SearchScreen chips={screen.chips} />;
  return <AccountScreen accountId={screen.accountId} />;
}
