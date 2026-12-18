import { Page } from '../../ui/Page/Page';
import { IncomeExpenseHero } from '../IncomeExpense/IncomeExpenseHero';
import type { YearData } from '../Year/YearData';
import { yearFiguresOf } from '../Year/yearFiguresOf';
import { YearTotalsHeading } from './YearTotalsHeading';
import { YearTotalsStats } from './YearTotalsStats';
import { yearTotalsView } from './yearTotalsView';

export function YearTotalsPage({ data }: { data: YearData }): React.JSX.Element {
  const figures = yearFiguresOf(data);
  const hero = <IncomeExpenseHero view={yearTotalsView(figures, data.today)} />;
  return (
    <Page title="Доходы и расходы" aside={hero}>
      <YearTotalsHeading figures={figures} />
      <YearTotalsStats figures={figures} data={data} />
    </Page>
  );
}
