import { formatMonthName } from '../../domain/format/formatMonthName';
import type { VerdictText } from '../../domain/rule/VerdictText';
import styles from './Rule.module.css';

type Props = { verdict: VerdictText; month: string };

export function RuleHeadline({ verdict, month }: Props): React.JSX.Element {
  const { title, sub, sumOnly } = verdict;
  return (
    <header className={styles.heading}>
      <span className={styles.month}>{formatMonthName(month)}</span>
      <h2 className={styles.title}>{sumOnly ? sub : title}</h2>
      {sumOnly ? null : <p className={styles.subtitle}>{sub}</p>}
    </header>
  );
}
