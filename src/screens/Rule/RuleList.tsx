import type { RuleBreakdown } from '../../domain/rule/RuleBreakdown';
import type { RuleKind } from '../../domain/rule/RuleKind';
import { RuleListGroup } from './RuleListGroup';
import { RuleListHead } from './RuleListHead';
import type { RuleScope } from './RuleScope';
import styles from './Rule.module.css';

type Props = { kind: RuleKind; first: boolean; rule: RuleBreakdown; scope: RuleScope };

export function RuleList({ first, ...props }: Props): React.JSX.Element {
  return (
    <section className={styles.part}>
      {first ? <RuleListHead /> : null}
      <RuleListGroup {...props} />
    </section>
  );
}
