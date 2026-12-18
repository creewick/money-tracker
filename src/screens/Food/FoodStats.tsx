import type { Category } from '../../domain/categories/Category';
import { formatMonthName } from '../../domain/format/formatMonthName';
import { useCategorySearch } from '../Categories/useCategorySearch';
import { FoodLists } from './FoodLists';
import { FoodPerDayCell } from './FoodPerDayCell';
import type { FoodView } from './FoodView';

type Props = { view: FoodView; month: string; categories: readonly Category[] };

export function FoodStats({ view, month, categories }: Props): React.JSX.Element {
  const onOpen = useCategorySearch(month);
  const cell = { label: formatMonthName(month), total: view.food.total, per: view.perDay };
  return (
    <>
      <FoodPerDayCell {...cell} perLabel="В день" />
      <FoodLists view={view} onOpen={onOpen} categories={categories} />
    </>
  );
}
