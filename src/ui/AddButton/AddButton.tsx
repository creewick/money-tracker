import { PlusIcon } from '../icons/PlusIcon';
import styles from './AddButton.module.css';

type Props = { label: string; onClick: () => void };

export function AddButton({ label, onClick }: Props): React.JSX.Element {
  return (
    <button type="button" className={styles.button} aria-label={label} onClick={onClick} data-glass>
      <PlusIcon />
    </button>
  );
}
