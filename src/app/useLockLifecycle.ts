import { useEffect } from 'react';
import { startLock } from '../state/lock/startLock';
import { watchRelock } from '../state/lock/watchRelock';

export function useLockLifecycle(): void {
  useEffect(() => {
    void startLock();
    return watchRelock();
  }, []);
}
