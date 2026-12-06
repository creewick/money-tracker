import type { RuleBreakdown } from '../../domain/rule/RuleBreakdown';
import type { RuleKind } from '../../domain/rule/RuleKind';
import { useToggle } from '../../ui/useToggle';
import { RuleGroupBody } from './RuleGroupBody';
import type { RuleScope } from './RuleScope';
import { RuleTotalRow } from './RuleTotalRow';
import styles from './Rule.module.css';

type Props = { kind: RuleKind; rule: RuleBreakdown; scope: RuleScope };

export function RuleListGroup(props: Props): React.JSX.Element {
  const { on, toggle } = useToggle();
  return (
    <div className={styles.group} data-open={on}>
      <RuleTotalRow kind={props.kind} rule={props.rule} onToggle={toggle} />
      <RuleGroupBody {...props} />
    </div>
  );
}
