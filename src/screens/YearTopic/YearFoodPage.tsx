import { foodVerdict } from '../../domain/food/foodVerdict';
import { foodColorsOf } from '../../ui/foodColorsOf';
import { Page } from '../../ui/Page/Page';
import { FoodHeading } from '../Food/FoodHeading';
import { FoodHero } from '../Food/FoodHero';
import type { YearData } from '../Year/YearData';
import { yearFoodView } from './yearFoodView';
import { YearFoodStats } from './YearFoodStats';

export function YearFoodPage({ data }: { data: YearData }): React.JSX.Element {
  const view = yearFoodView(data);
  const hero = <FoodHero food={view.food} colors={foodColorsOf()} />;
  return (
    <Page title="Питание" aside={hero}>
      <FoodHeading verdict={foodVerdict(view.food)} label={`${data.year} год`} />
      {view.food.share === null ? null : <YearFoodStats view={view} data={data} />}
    </Page>
  );
}
