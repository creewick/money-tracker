import type { MouseEvent, ReactNode } from 'react';
import { useBackButton } from '../../telegram/useBackButton';
import styles from './Sheet.module.css';

type SheetBackdropProps = { onClose: () => void; children: ReactNode };

export function SheetBackdrop({ onClose, children }: SheetBackdropProps): React.JSX.Element {
  useBackButton(onClose);
  return (
    <div className={styles.backdrop} onClick={closeOnBackdrop(onClose)}>
      {children}
    </div>
  );
}

function closeOnBackdrop(onClose: () => void): (event: MouseEvent) => void {
  return (event) => {
    if (event.target === event.currentTarget) onClose();
  };
}
