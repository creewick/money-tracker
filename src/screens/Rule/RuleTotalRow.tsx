import { formatMoney } from '../../domain/format/formatMoney';
import { RULE_NAMES } from '../../domain/rule/RULE_NAMES';
import { RULE_NORMS } from '../../domain/rule/RULE_NORMS';
import type { RuleBreakdown } from '../../domain/rule/RuleBreakdown';
import type { RuleKind } from '../../domain/rule/RuleKind';
import { RuleBar } from './RuleBar';
import { RuleFigures } from './RuleFigures';
import styles from './Rule.module.css';

type Props = { kind: RuleKind; rule: RuleBreakdown };

export function RuleTotalRow({ kind, rule }: Props): React.JSX.Element {
  const share = `${String(Math.round(rule.percents[kind]))} / ${String(RULE_NORMS[kind])}%`;
  return (
    <div className={styles.row} data-total="true">
      <span className={styles.totalName}>{RULE_NAMES[kind]}</span>
      <RuleFigures share={share} amount={formatMoney(rule.amounts[kind])} />
      <RuleBar kind={kind} fill={rule.amounts[kind] / rule.base} norm={RULE_NORMS[kind]} />
    </div>
  );
}
