import { formatMoney } from '../../domain/format/formatMoney';
import type { RuleKind } from '../../domain/rule/RuleKind';
import type { CategoryAmount } from '../../domain/summary/CategoryAmount';
import { bindArg } from '../../ui/bindArg';
import { categoryLookup } from '../../ui/categoryLookup';
import { useCategorySearch } from '../Categories/useCategorySearch';
import { RuleRow } from './RuleRow';
import type { RuleScope } from './RuleScope';

const PERCENT = 100;

type Scale = { base: number; top: number };
type Props = { row: CategoryAmount; kind: RuleKind; scale: Scale; scope: RuleScope };

export function RuleCategoryRow({ row, kind, scale, scope }: Props): React.JSX.Element {
  const open = useCategorySearch(scope.month);
  const category = categoryLookup(scope.data.categories)(row.categoryId);
  const share = `${String(Math.round((row.amount / scale.base) * PERCENT))}%`;
  const data = { category, name: category.name, share, kind, fill: row.amount / scale.top };
  return (
    <RuleRow data={{ ...data, amount: formatMoney(row.amount) }} onOpen={bindArg(open, category)} />
  );
}
