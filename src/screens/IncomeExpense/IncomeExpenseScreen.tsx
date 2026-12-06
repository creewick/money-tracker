import { Page } from '../../ui/Page/Page';
import { Placeholder } from '../../ui/Placeholder/Placeholder';
import { IncomeExpenseMonths } from './IncomeExpenseMonths';
import { useIncomeExpenseData } from './useIncomeExpenseData';

const NO_DATA = 'Загрузите выписку, чтобы увидеть доходы, расходы и прогноз';

export function IncomeExpenseScreen(): React.JSX.Element {
  const data = useIncomeExpenseData();
  if (data !== null) return <IncomeExpenseMonths data={data} />;
  return <Page title="Доходы и расходы">{<Placeholder text={NO_DATA} />}</Page>;
}
