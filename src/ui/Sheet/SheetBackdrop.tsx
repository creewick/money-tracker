import type { MouseEvent, ReactNode } from 'react';
import styles from './Sheet.module.css';

type SheetBackdropProps = { onClose: () => void; children: ReactNode };

export function SheetBackdrop({ onClose, children }: SheetBackdropProps): React.JSX.Element {
  const closeOnBackdrop = (event: MouseEvent): void => {
    if (event.target === event.currentTarget) onClose();
  };
  return (
    <div className={styles.backdrop} onClick={closeOnBackdrop}>
      {children}
    </div>
  );
}
