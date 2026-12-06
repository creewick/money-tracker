import type { RuleBreakdown } from '../../domain/rule/RuleBreakdown';
import type { RuleKind } from '../../domain/rule/RuleKind';
import { RuleCategoryRows } from './RuleCategoryRows';
import { RuleDepositRows } from './RuleDepositRows';
import type { RuleScope } from './RuleScope';

type Props = { kind: RuleKind; rule: RuleBreakdown; scope: RuleScope };

export function RuleRows({ kind, rule, scope }: Props): React.JSX.Element {
  if (kind === 'save') return <RuleDepositRows rule={rule} scope={scope} />;
  return <RuleCategoryRows kind={kind} rule={rule} scope={scope} />;
}
