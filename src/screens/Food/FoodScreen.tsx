import { Page } from '../../ui/Page/Page';
import { Placeholder } from '../../ui/Placeholder/Placeholder';
import { useIncomeExpenseData } from '../IncomeExpense/useIncomeExpenseData';
import { FoodMonths } from './FoodMonths';
import { FoodSettingsButton } from './FoodSettingsButton';

const NO_DATA = 'Загрузите выписку, чтобы увидеть траты на еду';

export function FoodScreen(): React.JSX.Element {
  const data = useIncomeExpenseData();
  if (data !== null) return <FoodMonths data={data} />;
  return (
    <Page title="Питание" end={<FoodSettingsButton />}>
      {<Placeholder text={NO_DATA} />}
    </Page>
  );
}
