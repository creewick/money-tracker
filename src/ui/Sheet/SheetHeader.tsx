import { CloseIcon } from '../icons/CloseIcon';
import styles from './Sheet.module.css';

type SheetHeaderProps = { title: string; onClose: () => void };

export function SheetHeader({ title, onClose }: SheetHeaderProps): React.JSX.Element {
  return (
    <div className={styles.header}>
      <button type="button" className={styles.round} aria-label="Закрыть" onClick={onClose}>
        <CloseIcon />
      </button>
      <h2 className={styles.title}>{title}</h2>
    </div>
  );
}
