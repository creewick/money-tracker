import type { ReactNode } from 'react';
import styles from './IncomeExpenseCells.module.css';

type Props = { cells: ReactNode; verdict: string; section?: ReactNode };

export function CardCellsFoot({ cells, verdict, section }: Props): React.JSX.Element {
  return (
    <>
      {cells}
      {section === undefined ? null : <div className={styles.section}>{section}</div>}
      <p className={styles.verdict}>{verdict}</p>
    </>
  );
}
