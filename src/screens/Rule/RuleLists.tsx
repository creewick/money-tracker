import { LIST_ORDER } from '../../domain/rule/LIST_ORDER';
import type { RuleBreakdown } from '../../domain/rule/RuleBreakdown';
import { amountWidthStyle } from './amountWidthStyle';
import { RuleList } from './RuleList';
import type { RuleScope } from './RuleScope';
import styles from './Rule.module.css';

type Props = { rule: RuleBreakdown; scope: RuleScope };

export function RuleLists({ rule, scope }: Props): React.JSX.Element {
  const lists = LIST_ORDER.map((kind, i) => (
    <RuleList key={kind} kind={kind} first={i === 0} rule={rule} scope={scope} />
  ));
  return (
    <div className={styles.lists} style={amountWidthStyle(rule)}>
      {lists}
    </div>
  );
}
