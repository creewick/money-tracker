import { formatMoney } from '../../domain/format/formatMoney';
import { RULE_NORMS } from '../../domain/rule/RULE_NORMS';
import type { RuleBreakdown } from '../../domain/rule/RuleBreakdown';
import type { RuleKind } from '../../domain/rule/RuleKind';
import { RuleBar } from './RuleBar';
import { RuleFigures } from './RuleFigures';
import { RuleTotalName } from './RuleTotalName';
import { ruleShareText } from './ruleShareText';
import styles from './Rule.module.css';

type Props = { kind: RuleKind; rule: RuleBreakdown; onToggle: () => void };

export function RuleTotalRow({ kind, rule, onToggle }: Props): React.JSX.Element {
  const amount = rule.amounts[kind];
  return (
    <button type="button" className={styles.row} data-total="true" onClick={onToggle}>
      <RuleTotalName kind={kind} />
      <RuleFigures share={ruleShareText(kind, rule)} amount={formatMoney(amount)} />
      <RuleBar kind={kind} fill={amount / rule.base} norm={RULE_NORMS[kind]} />
    </button>
  );
}
