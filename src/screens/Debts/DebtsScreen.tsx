import { sumDebts } from '../../domain/debts/sumDebts';
import { useDebts } from '../../state/useDebts';
import { Page } from '../../ui/Page/Page';
import { DebtLists } from './DebtLists';
import { DebtsHero } from './DebtsHero';

export function DebtsScreen(): React.JSX.Element {
  const debts = useDebts();
  const totals = sumDebts(debts);
  return (
    <Page title="Долги" aside={<DebtsHero totals={totals} />}>
      <DebtLists debts={debts} totals={totals} />
    </Page>
  );
}
