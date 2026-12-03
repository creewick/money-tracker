import { useValueStore } from '../../state/useValueStore';
import { toastState } from './toastState';
import styles from './Toast.module.css';

export function Toast(): React.JSX.Element | null {
  const message = useValueStore(toastState);
  if (message === null) return null;
  return (
    <div className={styles.toast} role="status" aria-live="polite">
      {message.busy ? <i className={styles.spinner} aria-hidden="true" /> : null}
      <span>{message.text}</span>
    </div>
  );
}
