import type { Category } from '../../domain/categories/Category';
import { FoodLists } from './FoodLists';
import { FoodPerDayCell } from './FoodPerDayCell';
import type { FoodView } from './FoodView';

type Props = { view: FoodView; month: string; categories: readonly Category[] };

export function FoodStats({ view, month, categories }: Props): React.JSX.Element {
  return (
    <>
      <FoodPerDayCell month={month} total={view.food.total} perDay={view.perDay} />
      <FoodLists view={view} month={month} categories={categories} />
    </>
  );
}
