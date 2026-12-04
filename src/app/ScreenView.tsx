import { AccountScreen } from '../screens/Account/AccountScreen';
import { BalanceScreen } from '../screens/Balance/BalanceScreen';
import { CategoriesScreen } from '../screens/Categories/CategoriesScreen';
import { CategoryScreen } from '../screens/Category/CategoryScreen';
import { MerchantsScreen } from '../screens/Merchants/MerchantsScreen';
import { OperationScreen } from '../screens/Operation/OperationScreen';
import { OperationsScreen } from '../screens/Operations/OperationsScreen';
import { PlanScreen } from '../screens/Plan/PlanScreen';
import { ChangePasscodeScreen } from '../screens/Passcode/ChangePasscodeScreen';
import { PaydayScreen } from '../screens/Payday/PaydayScreen';
import { PlannedScreen } from '../screens/Planned/PlannedScreen';
import { SearchScreen } from '../screens/Search/SearchScreen';
import { SettingsScreen } from '../screens/Settings/SettingsScreen';
import type { Screen } from './Screen';

const SIMPLE_SCREENS = {
  balance: BalanceScreen,
  categories: CategoriesScreen,
  changePasscode: ChangePasscodeScreen,
  merchants: MerchantsScreen,
  operations: OperationsScreen,
  payday: PaydayScreen,
  planned: PlannedScreen,
  settings: SettingsScreen,
} as const;

export function ScreenView({ screen }: { screen: Screen }): React.JSX.Element {
  if (screen.name === 'category') return <CategoryScreen categoryId={screen.categoryId} />;
  if (screen.name === 'search') return <SearchScreen chips={screen.chips} />;
  if (screen.name === 'account') return <AccountScreen accountId={screen.accountId} />;
  if (screen.name === 'operation') return <OperationScreen {...screen} />;
  if (screen.name === 'plan') return <PlanScreen planId={screen.planId} />;
  const Simple = SIMPLE_SCREENS[screen.name];
  return <Simple />;
}
