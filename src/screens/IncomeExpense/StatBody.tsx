import type { StatCellData } from './StatCellData';
import { StatLabel } from './StatLabel';
import { StatValue } from './StatValue';
import styles from './IncomeExpense.module.css';

type Props = { data: StatCellData; chevron: boolean };

export function StatBody({ data, chevron }: Props): React.JSX.Element {
  return (
    <>
      <StatLabel color={data.color} label={data.label} chevron={chevron} />
      <StatValue value={data.value} />
      <span className={styles.statSub}>{data.sub}</span>
    </>
  );
}
