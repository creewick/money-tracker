import type { RuleBreakdown } from '../../domain/rule/RuleBreakdown';
import { DEPOSIT_MOVES } from './DEPOSIT_MOVES';
import { RuleDepositRow } from './RuleDepositRow';
import type { RuleScope } from './RuleScope';

type Props = { rule: RuleBreakdown; scope: RuleScope };

export function RuleDepositRows({ rule, scope }: Props): React.JSX.Element {
  const top = Math.max(1, rule.put, rule.took);
  const items = DEPOSIT_MOVES.map(({ side, ...move }) => (
    <RuleDepositRow key={side} {...move} value={rule[side]} top={top} scope={scope} />
  ));
  return <>{items}</>;
}
