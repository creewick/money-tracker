import { useState } from 'react';
import { useOpenedMonth } from '../../app/useOpenedMonth';
import { Page } from '../../ui/Page/Page';
import type { CategoriesData } from './CategoriesData';
import { CategoriesSwiper } from './CategoriesSwiper';
import { CategoryMonthTable } from './CategoryMonthTable';

export function CategoriesMonths({ data }: { data: CategoriesData }): React.JSX.Element {
  const [month, setMonth] = useState(useOpenedMonth(data.today));
  const swiper = <CategoriesSwiper data={data} month={month} onMonth={setMonth} />;
  return (
    <Page title="Категории" aside={swiper}>
      <CategoryMonthTable data={data} month={month} />
    </Page>
  );
}
