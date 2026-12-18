import { FoodLists } from '../Food/FoodLists';
import { FoodPerDayCell } from '../Food/FoodPerDayCell';
import type { FoodView } from '../Food/FoodView';
import type { YearData } from '../Year/YearData';
import { useYearCategorySearch } from './useYearCategorySearch';

type Props = { view: FoodView; data: YearData };

export function YearFoodStats({ view, data }: Props): React.JSX.Element {
  const onOpen = useYearCategorySearch(data, 'expense');
  const cell = { label: data.year, total: view.food.total, per: view.perDay, perLabel: 'В месяц' };
  return (
    <>
      <FoodPerDayCell {...cell} />
      <FoodLists view={view} onOpen={onOpen} categories={data.categories} />
    </>
  );
}
