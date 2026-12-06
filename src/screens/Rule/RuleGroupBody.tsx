import type { RuleBreakdown } from '../../domain/rule/RuleBreakdown';
import type { RuleKind } from '../../domain/rule/RuleKind';
import { RuleRows } from './RuleRows';
import type { RuleScope } from './RuleScope';
import styles from './Rule.module.css';

type Props = { kind: RuleKind; rule: RuleBreakdown; scope: RuleScope };

export function RuleGroupBody(props: Props): React.JSX.Element {
  return (
    <div className={styles.groupBody}>
      <div>
        <RuleRows {...props} />
      </div>
    </div>
  );
}
