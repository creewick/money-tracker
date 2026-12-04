import type { Category } from '../../domain/categories/Category';
import type { CategoryForecastList } from '../../domain/forecast/CategoryForecastList';

export type ForecastTableProps = {
  list: CategoryForecastList;
  past: boolean;
  scale: number;
  open: boolean;
  onToggle: () => void;
  categoryOf: (id: string) => Category | undefined;
  onOpen: (category: Category) => void;
};
