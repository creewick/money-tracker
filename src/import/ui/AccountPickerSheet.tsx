import { Sheet } from '../../ui/Sheet/Sheet';
import type { AccountChoice } from '../ImportContext';
import { AccountPickerList } from './AccountPickerList';
import type { PendingChoice } from './PendingChoice';
import { statementCaption } from './statementCaption';
import styles from './AccountPickerSheet.module.css';

type Props = { pending: PendingChoice; onChoose: (choice: AccountChoice) => void };

export function AccountPickerSheet({ pending, onChoose }: Props): React.JSX.Element {
  return (
    <Sheet title="Какой это счёт?" onClose={cancelWith(onChoose)}>
      <p className={styles.caption}>{statementCaption(pending.statement)}</p>
      <AccountPickerList candidates={pending.candidates} onChoose={onChoose} />
    </Sheet>
  );
}

function cancelWith(onChoose: Props['onChoose']): () => void {
  return () => {
    onChoose(null);
  };
}
