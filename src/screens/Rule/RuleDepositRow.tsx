import { formatMoney } from '../../domain/format/formatMoney';
import { bindArg } from '../../ui/bindArg';
import { categoryLookup } from '../../ui/categoryLookup';
import { useCategorySearch } from '../Categories/useCategorySearch';
import { RuleRow } from './RuleRow';
import type { RuleScope } from './RuleScope';

const OWN_CATEGORY = 'own';
const MIN_AMOUNT = 1;

type Props = { name: string; sign: string; value: number; top: number; scope: RuleScope };

export function RuleDepositRow({ name, sign, value, top, scope }: Props): React.JSX.Element | null {
  const open = useCategorySearch(scope.month);
  const category = categoryLookup(scope.data.categories)(OWN_CATEGORY);
  if (value < MIN_AMOUNT) return null;
  const data = { category, name, share: '', kind: 'save', fill: value / top } as const;
  const amount = `${sign}${formatMoney(value)}`;
  return <RuleRow data={{ ...data, amount }} onOpen={bindArg(open, category)} />;
}
