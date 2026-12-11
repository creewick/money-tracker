import type { ReactNode } from 'react';
import styles from './IncomeExpenseCells.module.css';

type Props = { cells: ReactNode; verdict: string };

export function CardCellsFoot({ cells, verdict }: Props): React.JSX.Element {
  return (
    <>
      {cells}
      <p className={styles.verdict}>{verdict}</p>
    </>
  );
}
