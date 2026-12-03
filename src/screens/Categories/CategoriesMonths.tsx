import { useState } from 'react';
import { monthOf } from '../../domain/dates/monthOf';
import { MonthSwiper } from '../../ui/MonthSwiper/MonthSwiper';
import type { CategoriesData } from './CategoriesData';
import { CategoriesHero } from './CategoriesHero';
import { CategoryMonthTable } from './CategoryMonthTable';

export function CategoriesMonths({ data }: { data: CategoriesData }): React.JSX.Element {
  const [month, setMonth] = useState(() => monthOf(data.today));
  const hero = (page: string): React.JSX.Element => <CategoriesHero data={data} month={page} />;
  return (
    <>
      <MonthSwiper months={data.months} selected={month} onSelect={setMonth} page={hero} />
      <CategoryMonthTable data={data} month={month} />
    </>
  );
}
