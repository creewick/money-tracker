import { useState } from 'react';
import { useOpenedMonth } from '../../app/useOpenedMonth';
import { Page } from '../../ui/Page/Page';
import { IncomeExpenseBody } from './IncomeExpenseBody';
import type { IncomeExpenseData } from './IncomeExpenseData';
import { incomeExpenseViewOf } from './incomeExpenseViewOf';
import { IncomeExpenseSwiper } from './IncomeExpenseSwiper';

export function IncomeExpenseMonths({ data }: { data: IncomeExpenseData }): React.JSX.Element {
  const [month, setMonth] = useState(useOpenedMonth(data.input.today));
  const aside = <IncomeExpenseSwiper data={data} month={month} onMonth={setMonth} />;
  return (
    <Page title="Доходы и расходы" aside={aside}>
      <IncomeExpenseBody view={incomeExpenseViewOf(data, month)} month={month} />
    </Page>
  );
}
