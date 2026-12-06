import { Page } from '../../ui/Page/Page';
import { Placeholder } from '../../ui/Placeholder/Placeholder';
import { SavingsView } from './SavingsView';
import { useSavingsInput } from './useSavingsInput';

const NO_DEPOSITS = 'Добавьте депозит — он появится здесь';

export function SavingsScreen(): React.JSX.Element {
  const input = useSavingsInput();
  const hasDeposit = input?.ledger.accounts.some((account) => account.kind === 'deposit');
  if (input !== null && hasDeposit === true) return <SavingsView input={input} />;
  return <Page title="Накопления">{<Placeholder text={NO_DEPOSITS} />}</Page>;
}
