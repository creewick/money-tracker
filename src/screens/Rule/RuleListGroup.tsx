import type { RuleBreakdown } from '../../domain/rule/RuleBreakdown';
import type { RuleKind } from '../../domain/rule/RuleKind';
import { RuleRows } from './RuleRows';
import type { RuleScope } from './RuleScope';
import { RuleTotalRow } from './RuleTotalRow';
import styles from './Rule.module.css';

type Props = { kind: RuleKind; rule: RuleBreakdown; scope: RuleScope };

export function RuleListGroup(props: Props): React.JSX.Element {
  return (
    <div className={styles.group}>
      <RuleTotalRow kind={props.kind} rule={props.rule} />
      <RuleRows {...props} />
    </div>
  );
}
