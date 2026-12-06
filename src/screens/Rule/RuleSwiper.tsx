import { MonthSwiper } from '../../ui/MonthSwiper/MonthSwiper';
import type { CategoriesData } from '../Categories/CategoriesData';
import { RuleHero } from './RuleHero';

type Props = { data: CategoriesData; month: string; onMonth: (month: string) => void };

export function RuleSwiper({ data, month, onMonth }: Props): React.JSX.Element {
  const hero = (page: string): React.JSX.Element => <RuleHero data={data} month={page} />;
  return (
    <MonthSwiper months={data.months} selected={month} onSelect={onMonth} page={hero} fullHeight />
  );
}
