import { ListRow } from '../../ui/ListRow/ListRow';
import type { AccountChoice } from '../ImportContext';

type Props = { onChoose: (choice: AccountChoice) => void };

export function NewAccountRow({ onChoose }: Props): React.JSX.Element {
  const createNew = (): void => {
    onChoose('new');
  };
  return <ListRow title="Новый счёт" tone="accent" onClick={createNew} />;
}
