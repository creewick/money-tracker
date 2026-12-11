import type { RuleBreakdown } from '../../../domain/rule/RuleBreakdown';
import type { RuleKind } from '../../../domain/rule/RuleKind';
import { RULE_NORMS } from '../../../domain/rule/RULE_NORMS';
import styles from './RuleRow.module.css';

type Props = { rule: RuleBreakdown; kind: RuleKind };

export function RuleShare({ rule, kind }: Props): React.JSX.Element {
  const fact = String(Math.round(rule.percents[kind]));
  return (
    <span>
      <span className={styles.share}>{fact}</span>
      <span className={styles.norm}>{`/${String(RULE_NORMS[kind])}%`}</span>
    </span>
  );
}
