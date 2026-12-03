import { MonthSwiper } from '../../ui/MonthSwiper/MonthSwiper';
import type { CategoriesData } from './CategoriesData';
import { CategoriesHero } from './CategoriesHero';

type Props = { data: CategoriesData; month: string; onMonth: (month: string) => void };

export function CategoriesSwiper({ data, month, onMonth }: Props): React.JSX.Element {
  const hero = (page: string): React.JSX.Element => <CategoriesHero data={data} month={page} />;
  return (
    <MonthSwiper months={data.months} selected={month} onSelect={onMonth} page={hero} fullHeight />
  );
}
