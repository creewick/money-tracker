import type { Category } from '../../domain/categories/Category';
import { formatAmount } from '../../domain/format/formatAmount';
import { bindArg } from '../../ui/bindArg';
import { categoryLookup } from '../../ui/categoryLookup';
import { foodColorsOf } from '../../ui/foodColorsOf';
import { useCategorySearch } from '../Categories/useCategorySearch';
import { StatCell } from '../IncomeExpense/StatCell';
import styles from '../IncomeExpense/IncomeExpense.module.css';
import { foodCells } from './foodCells';
import type { FoodView } from './FoodView';

type Props = { view: FoodView; month: string; categories: readonly Category[] };

export function FoodStats({ view, month, categories }: Props): React.JSX.Element {
  const open = useCategorySearch(month);
  const lookup = categoryLookup(categories);
  const cells = foodCells(view, foodColorsOf(categories)).map(({ categoryId, value, ...look }) => {
    const data = { ...look, kind: null, value: formatAmount(value), sub: '' };
    const onOpen = categoryId === null ? undefined : bindArg(open, lookup(categoryId));
    return <StatCell key={look.label} data={data} onOpen={onOpen} />;
  });
  return <div className={styles.stats}>{cells}</div>;
}
