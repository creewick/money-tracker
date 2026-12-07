import { FoodGauge } from '../../charts/FoodGauge';
import { foodGaugeOf } from '../../domain/food/foodGaugeOf';
import type { FoodFigures } from '../../domain/food/FoodFigures';
import type { FoodColors } from '../../ui/FoodColors';
import styles from '../IncomeExpense/IncomeExpense.module.css';
import { FoodPercent } from './FoodPercent';

type Props = { food: FoodFigures; colors: FoodColors };

export function FoodHero({ food, colors }: Props): React.JSX.Element {
  return (
    <section className={styles.hero}>
      <div className={styles.ring}>
        <FoodGauge gauge={foodGaugeOf(food)} colors={colors} />
        <FoodPercent share={food.share} />
      </div>
    </section>
  );
}
