import { useState } from 'react';
import { monthOf } from '../../domain/dates/monthOf';
import { Page } from '../../ui/Page/Page';
import type { IncomeExpenseData } from '../IncomeExpense/IncomeExpenseData';
import { FoodBody } from './FoodBody';
import { FoodSwiper } from './FoodSwiper';

export function FoodMonths({ data }: { data: IncomeExpenseData }): React.JSX.Element {
  const [month, setMonth] = useState(() => monthOf(data.input.today));
  const aside = <FoodSwiper data={data} month={month} onMonth={setMonth} />;
  return (
    <Page title="Питание" aside={aside}>
      <FoodBody data={data} month={month} />
    </Page>
  );
}
