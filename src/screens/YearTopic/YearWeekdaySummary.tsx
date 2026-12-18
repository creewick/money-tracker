import { YearWeekdayHead } from './YearWeekdayHead';
import { YearWeekdayTip } from './YearWeekdayTip';
import styles from '../Months/Months.module.css';

type Props = { values: readonly number[]; selected: number | null };

export function YearWeekdaySummary({ values, selected }: Props): React.JSX.Element {
  return (
    <div className={styles.summary} data-selected={selected !== null}>
      <YearWeekdayHead values={values} />
      {selected === null ? null : <YearWeekdayTip values={values} selected={selected} />}
    </div>
  );
}
