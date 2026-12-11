import { FOOD_SIDE_TITLES } from '../../domain/food/FOOD_SIDE_TITLES';
import { useFoodSettings } from '../../state/useFoodSettings';
import { Page } from '../../ui/Page/Page';
import { FoodSideGrid } from './FoodSideGrid';
import { useExpenseCategories } from './useExpenseCategories';

export function FoodSettingsScreen(): React.JSX.Element {
  const shared = { categories: useExpenseCategories(), settings: useFoodSettings() };
  return (
    <Page title="Питание: категории">
      <FoodSideGrid title={FOOD_SIDE_TITLES.home} side="home" {...shared} />
      <FoodSideGrid title={FOOD_SIDE_TITLES.out} side="out" {...shared} />
    </Page>
  );
}
