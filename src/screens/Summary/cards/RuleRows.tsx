import { LIST_ORDER } from '../../../domain/rule/LIST_ORDER';
import type { RuleBreakdown } from '../../../domain/rule/RuleBreakdown';
import { RuleRow } from './RuleRow';
import styles from './OperationsFoot.module.css';

export function RuleRows({ rule }: { rule: RuleBreakdown }): React.JSX.Element {
  const rows = LIST_ORDER.map((kind) => <RuleRow key={kind} rule={rule} kind={kind} />);
  return <div className={styles.lines}>{rows}</div>;
}
