import { RULE_NAMES } from '../../domain/rule/RULE_NAMES';
import type { RuleKind } from '../../domain/rule/RuleKind';
import { RuleChevron } from './RuleChevron';
import styles from './Rule.module.css';

export function RuleTotalName({ kind }: { kind: RuleKind }): React.JSX.Element {
  return (
    <span className={styles.totalName}>
      {RULE_NAMES[kind]}
      <RuleChevron />
    </span>
  );
}
