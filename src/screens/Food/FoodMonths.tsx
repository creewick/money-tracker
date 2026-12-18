import { useState } from 'react';
import { useOpenedMonth } from '../../app/useOpenedMonth';
import { Page } from '../../ui/Page/Page';
import type { IncomeExpenseData } from '../IncomeExpense/IncomeExpenseData';
import { FoodBody } from './FoodBody';
import { FoodSettingsButton } from './FoodSettingsButton';
import { FoodSwiper } from './FoodSwiper';

export function FoodMonths({ data }: { data: IncomeExpenseData }): React.JSX.Element {
  const [month, setMonth] = useState(useOpenedMonth(data.input.today));
  const aside = <FoodSwiper data={data} month={month} onMonth={setMonth} />;
  return (
    <Page title="Питание" aside={aside} end={<FoodSettingsButton />}>
      <FoodBody data={data} month={month} />
    </Page>
  );
}
