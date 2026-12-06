import { SparkBars } from './SparkBars';
import styles from './Months.module.css';

type Props = { values: readonly number[]; focus: number; color: string };

export function CategorySpark({ values, focus, color }: Props): React.JSX.Element {
  return (
    <span className={styles.spark} style={{ '--spark': color }} aria-hidden="true">
      <SparkBars values={values} focus={focus} />
    </span>
  );
}
