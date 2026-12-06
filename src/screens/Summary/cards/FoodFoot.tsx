import type { Category } from '../../../domain/categories/Category';
import { foodVerdict } from '../../../domain/food/foodVerdict';
import type { FoodFigures } from '../../../domain/food/FoodFigures';
import { Columns } from '../../../ui/Columns/Columns';
import { foodColumns } from '../../Food/foodColumns';
import styles from './FoodFoot.module.css';

const NO_FOOD_YET = 'Трат на еду пока нет';

type Props = { food: FoodFigures; categories: readonly Category[] };

export function FoodFoot({ food, categories }: Props): React.JSX.Element {
  const sub = food.share === null ? NO_FOOD_YET : foodVerdict(food).sub;
  return (
    <div className={styles.foot}>
      <Columns items={foodColumns(food, categories)} />
      <div className={styles.verdict}>{sub}</div>
    </div>
  );
}
