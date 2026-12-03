import { AccountScreen } from '../screens/Account/AccountScreen';
import { CategoriesScreen } from '../screens/Categories/CategoriesScreen';
import { CategoryScreen } from '../screens/Category/CategoryScreen';
import { MerchantsScreen } from '../screens/Merchants/MerchantsScreen';
import { OperationScreen } from '../screens/Operation/OperationScreen';
import { OperationsScreen } from '../screens/Operations/OperationsScreen';
import { SearchScreen } from '../screens/Search/SearchScreen';
import type { Screen } from './Screen';

const SIMPLE_SCREENS = {
  categories: CategoriesScreen,
  merchants: MerchantsScreen,
  operations: OperationsScreen,
} as const;

export function ScreenView({ screen }: { screen: Screen }): React.JSX.Element {
  if (screen.name === 'category') return <CategoryScreen categoryId={screen.categoryId} />;
  if (screen.name === 'search') return <SearchScreen chips={screen.chips} />;
  if (screen.name === 'account') return <AccountScreen accountId={screen.accountId} />;
  if (screen.name === 'operation') return <OperationScreen {...screen} />;
  const Simple = SIMPLE_SCREENS[screen.name];
  return <Simple />;
}
