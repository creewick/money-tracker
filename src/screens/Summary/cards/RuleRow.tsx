import { formatAmount } from '../../../domain/format/formatAmount';
import { NBSP } from '../../../domain/format/NBSP';
import type { RuleBreakdown } from '../../../domain/rule/RuleBreakdown';
import type { RuleKind } from '../../../domain/rule/RuleKind';
import { RULE_NAMES } from '../../../domain/rule/RULE_NAMES';
import { RULE_COLORS } from '../../../ui/RULE_COLORS';
import { RuleShare } from './RuleShare';
import styles from './RuleRow.module.css';

type Props = { rule: RuleBreakdown; kind: RuleKind };

function RuleHead({ rule, kind }: Props): React.JSX.Element {
  return (
    <div className={styles.head}>
      <RuleShare rule={rule} kind={kind} />
      <span className={styles.name}>{RULE_NAMES[kind].toLowerCase()}</span>
    </div>
  );
}

function RuleSum({ rule, kind }: Props): React.JSX.Element {
  return <span className={styles.sum}>{`${formatAmount(rule.amounts[kind])}${NBSP}₸`}</span>;
}

export function RuleRow({ rule, kind }: Props): React.JSX.Element {
  const dot = <i className={styles.dot} style={{ '--c': RULE_COLORS[kind].solid }} />;
  return (
    <div className={styles.row}>
      {dot}
      <RuleHead rule={rule} kind={kind} />
      <RuleSum rule={rule} kind={kind} />
    </div>
  );
}
