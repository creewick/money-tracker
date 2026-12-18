import { BalanceScreen } from '../screens/Balance/BalanceScreen';
import { CategoriesScreen } from '../screens/Categories/CategoriesScreen';
import { DebtsScreen } from '../screens/Debts/DebtsScreen';
import { FoodScreen } from '../screens/Food/FoodScreen';
import { FoodSettingsScreen } from '../screens/FoodSettings/FoodSettingsScreen';
import { IncomeExpenseScreen } from '../screens/IncomeExpense/IncomeExpenseScreen';
import { MerchantsScreen } from '../screens/Merchants/MerchantsScreen';
import { MonthsScreen } from '../screens/Months/MonthsScreen';
import { OperationScreen } from '../screens/Operation/OperationScreen';
import { OperationsScreen } from '../screens/Operations/OperationsScreen';
import { ChangePasscodeScreen } from '../screens/Passcode/ChangePasscodeScreen';
import { PaydayScreen } from '../screens/Payday/PaydayScreen';
import { PlanScreen } from '../screens/Plan/PlanScreen';
import { PlannedScreen } from '../screens/Planned/PlannedScreen';
import { RuleScreen } from '../screens/Rule/RuleScreen';
import { SavingsScreen } from '../screens/Savings/SavingsScreen';
import { SettingsScreen } from '../screens/Settings/SettingsScreen';
import { YearTopicScreen } from '../screens/YearTopic/YearTopicScreen';
import type { Screen } from './Screen';

type Rest = Exclude<
  Screen,
  { name: 'category' | 'search' | 'account' | 'merchant' | 'subjectTrends' }
>;

const SIMPLE_SCREENS = {
  balance: BalanceScreen,
  categories: CategoriesScreen,
  changePasscode: ChangePasscodeScreen,
  debts: DebtsScreen,
  food: FoodScreen,
  foodSettings: FoodSettingsScreen,
  incomeExpense: IncomeExpenseScreen,
  merchants: MerchantsScreen,
  operations: OperationsScreen,
  payday: PaydayScreen,
  planned: PlannedScreen,
  rule: RuleScreen,
  savings: SavingsScreen,
  settings: SettingsScreen,
} as const;

export function ScreenViewMore({ screen }: { screen: Rest }): React.JSX.Element {
  if (screen.name === 'operation') return <OperationScreen {...screen} />;
  if (screen.name === 'months') return <MonthsScreen kind={screen.kind} />;
  if (screen.name === 'yearTopic') return <YearTopicScreen {...screen} />;
  if (screen.name === 'plan') return <PlanScreen planId={screen.planId} />;
  const Simple = SIMPLE_SCREENS[screen.name];
  return <Simple />;
}
