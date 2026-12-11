import type { RuleBreakdown } from '../../../domain/rule/RuleBreakdown';
import type { RuleKind } from '../../../domain/rule/RuleKind';
import { RuleRow } from './RuleRow';
import styles from './OperationsFoot.module.css';

type Props = { rule: RuleBreakdown; kinds: readonly RuleKind[] };

export function RuleRows({ rule, kinds }: Props): React.JSX.Element {
  const rows = kinds.map((kind) => <RuleRow key={kind} rule={rule} kind={kind} />);
  return <div className={styles.lines}>{rows}</div>;
}
