import type { IncomeExpenseView } from '../../IncomeExpense/IncomeExpenseView';
import { CardCellsFoot } from './CardCellsFoot';
import { IncomeExpenseCells } from './IncomeExpenseCells';

type Props = { view: IncomeExpenseView; verdict: string };

export function IncomeExpenseLargeFoot({ view, verdict }: Props): React.JSX.Element {
  return <CardCellsFoot cells={<IncomeExpenseCells view={view} />} verdict={verdict} />;
}
