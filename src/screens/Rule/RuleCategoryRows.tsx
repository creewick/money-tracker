import type { RuleBreakdown } from '../../domain/rule/RuleBreakdown';
import type { RuleKind } from '../../domain/rule/RuleKind';
import { RuleCategoryRow } from './RuleCategoryRow';
import type { RuleScope } from './RuleScope';

type Props = { kind: RuleKind; rule: RuleBreakdown; scope: RuleScope };

export function RuleCategoryRows({ kind, rule, scope }: Props): React.JSX.Element {
  const rows = kind === 'need' ? rule.needRows : rule.wantRows;
  const scale = { base: rule.base, top: Math.max(1, ...rows.map((row) => row.amount)) };
  const items = rows.map((row) => (
    <RuleCategoryRow key={row.categoryId} {...{ row, kind, scale, scope }} />
  ));
  return <>{items}</>;
}
