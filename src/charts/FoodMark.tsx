import { FoodMarkDot } from './FoodMarkDot';
import { findFoodMarkSides } from './findFoodMarkSides';
import type { GaugeRun } from './GaugeRun';
import styles from './gauge.module.css';

export function FoodMark({ run }: { run: GaugeRun }): React.JSX.Element {
  const { first, last, cross } = findFoodMarkSides(run);
  if (cross === null) return <FoodMarkDot side={last} />;
  return (
    <>
      <FoodMarkDot side={first} phase={styles.leaving} cross={cross} />
      <FoodMarkDot side={last} phase={styles.arriving} cross={cross} />
    </>
  );
}
