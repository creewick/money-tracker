import type { Category } from '../../domain/categories/Category';
import { FoodList } from './FoodList';
import { foodListsOf } from './foodListsOf';
import type { FoodView } from './FoodView';

type Props = {
  view: FoodView;
  onOpen: (category: Category) => void;
  categories: readonly Category[];
};

export function FoodListItems({ view, onOpen, categories }: Props): React.JSX.Element {
  const shared = { base: view.food.total, categories, onOpen };
  const items = foodListsOf(view).map((list, i) => (
    <FoodList key={list.key} list={list} first={i === 0} {...shared} />
  ));
  return <>{items}</>;
}
