import { formatMonthName } from '../../domain/format/formatMonthName';
import type { RuleBreakdown } from '../../domain/rule/RuleBreakdown';
import { ruleHeadline } from '../../domain/rule/ruleHeadline';
import styles from './Rule.module.css';

type Props = { rule: RuleBreakdown; month: string };

export function RuleHeadline({ rule, month }: Props): React.JSX.Element {
  const { title, subtitle } = ruleHeadline(rule);
  return (
    <header className={styles.heading}>
      <span className={styles.month}>{formatMonthName(month)}</span>
      <h2 className={styles.title}>{title}</h2>
      <p className={styles.subtitle}>{subtitle}</p>
    </header>
  );
}
