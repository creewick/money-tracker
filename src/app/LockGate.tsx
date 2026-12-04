import { lockState } from '../state/lock/lockState';
import { useValueStore } from '../state/useValueStore';
import styles from './LockGate.module.css';
import { LockView } from './LockView';
import { useLockLifecycle } from './useLockLifecycle';

export function LockGate(): React.JSX.Element | null {
  useLockLifecycle();
  const status = useValueStore(lockState);
  if (status === 'open') return null;
  return <div className={styles.overlay}>{<LockView status={status} />}</div>;
}
