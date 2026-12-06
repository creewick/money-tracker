import { CheckIcon } from '../../../ui/icons/CheckIcon';
import styles from '../../../ui/AddButton/AddButton.module.css';

const BUTTON = { type: 'button', className: styles.button, 'aria-label': 'Готово' } as const;

export function DoneButton({ onClick }: { onClick: () => void }): React.JSX.Element {
  return (
    <button {...BUTTON} onClick={onClick} data-glass>
      <CheckIcon />
    </button>
  );
}
