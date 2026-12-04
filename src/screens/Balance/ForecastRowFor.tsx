import type { Category } from '../../domain/categories/Category';
import type { CategoryForecastRow } from '../../domain/forecast/CategoryForecastRow';
import type { FlowKind } from '../../domain/forecast/FlowKind';
import { ForecastCategoryRow } from './ForecastCategoryRow';

type Props = {
  row: CategoryForecastRow;
  kind: FlowKind;
  past: boolean;
  scale: number;
  categoryOf: (id: string) => Category | undefined;
  onOpen: (category: Category) => void;
};

export function ForecastRowFor(props: Props): React.JSX.Element | null {
  const category = props.categoryOf(props.row.categoryId);
  return category === undefined ? null : <ForecastCategoryRow {...props} category={category} />;
}
