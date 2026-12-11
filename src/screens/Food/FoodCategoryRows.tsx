import { FoodCategoryRow } from './FoodCategoryRow';
import type { FoodListProps } from './FoodListProps';
import { foodRowsOf } from './foodRowsOf';
import { useFoodRowProps } from './useFoodRowProps';

export function FoodCategoryRows(props: FoodListProps): React.JSX.Element {
  const shared = useFoodRowProps(props);
  const rows = foodRowsOf(props.list, props.categories).map((row) => (
    <FoodCategoryRow key={row.category.id} {...row} {...shared} />
  ));
  return <>{rows}</>;
}
