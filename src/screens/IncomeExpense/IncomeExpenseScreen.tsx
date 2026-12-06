import { Page } from '../../ui/Page/Page';
import { Placeholder } from '../../ui/Placeholder/Placeholder';
import { IncomeExpenseHeading } from './IncomeExpenseHeading';
import { IncomeExpenseHero } from './IncomeExpenseHero';
import { IncomeExpenseStats } from './IncomeExpenseStats';
import { useIncomeExpense } from './useIncomeExpense';

const TITLE = 'Доходы и расходы';
const NO_DATA = 'Загрузите выписку, чтобы увидеть доходы, расходы и прогноз';

export function IncomeExpenseScreen(): React.JSX.Element {
  const view = useIncomeExpense();
  if (view === null) return <Page title={TITLE}>{<Placeholder text={NO_DATA} />}</Page>;
  return (
    <Page title={TITLE} aside={<IncomeExpenseHero view={view} />}>
      <IncomeExpenseHeading totals={view.totals} />
      <IncomeExpenseStats view={view} />
    </Page>
  );
}
