import { CloseIcon } from '../icons/CloseIcon';
import styles from './Tooltip.module.css';

export function CloseTooltip({ onClose }: { onClose: () => void }): React.JSX.Element {
  return (
    <button type="button" className={styles.close} aria-label="Закрыть подсказку" onClick={onClose}>
      <CloseIcon />
    </button>
  );
}
