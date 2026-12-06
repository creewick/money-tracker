import { FoodGauge } from '../../charts/FoodGauge';
import { foodGaugeOf } from '../../domain/food/foodGaugeOf';
import type { FoodFigures } from '../../domain/food/FoodFigures';
import styles from '../IncomeExpense/IncomeExpense.module.css';
import { FoodPercent } from './FoodPercent';

export function FoodHero({ food }: { food: FoodFigures }): React.JSX.Element {
  return (
    <section className={styles.hero}>
      <div className={styles.ring}>
        <FoodGauge gauge={foodGaugeOf(food)} />
        <FoodPercent share={food.share} />
      </div>
    </section>
  );
}
