import { CheckIcon } from '../../../ui/icons/CheckIcon';
import styles from '../../../ui/AddButton/AddButton.module.css';

export function DoneButton({ onClick }: { onClick: () => void }): React.JSX.Element {
  return (
    <button type="button" className={styles.button} aria-label="Готово" onClick={onClick}>
      <CheckIcon />
    </button>
  );
}
