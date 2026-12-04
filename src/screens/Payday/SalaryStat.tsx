import { formatSignedAmount } from '../../domain/format/formatSignedAmount';
import { ChevronIcon } from '../../ui/icons/ChevronIcon';
import { PaydayStat } from './PaydayStat';
import { useSalarySearch } from './useSalarySearch';
import styles from './Payday.module.css';

const LABEL = (
  <>
    Зарплата
    <ChevronIcon className={styles.chevron} />
  </>
);

export function SalaryStat({ amount }: { amount: number }): React.JSX.Element {
  const stat = (
    <PaydayStat label={LABEL} color="var(--orange)" value={formatSignedAmount(amount)} />
  );
  return (
    <button type="button" className={styles.stat} onClick={useSalarySearch()}>
      {stat}
    </button>
  );
}
