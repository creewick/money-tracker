import type { Screen } from '../../app/Screen';
import type { Category } from '../../domain/categories/Category';

export type TrendsCardContext = {
  categories: readonly Category[];
  open: (screen: Screen) => void;
};
