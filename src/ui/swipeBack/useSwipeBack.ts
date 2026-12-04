import { useEffect, useRef, type RefObject } from 'react';
import { attachSwipeBack } from './attachSwipeBack';

type Dismiss = (() => void) | null;

export function useSwipeBack(onDismiss: Dismiss): RefObject<HTMLDivElement | null> {
  const ref = useRef<HTMLDivElement>(null);
  const latest = useLatest(onDismiss);
  const enabled = onDismiss !== null;
  useEffect(() => {
    if (!enabled || ref.current === null) return;
    return attachSwipeBack(ref.current, () => latest.current?.());
  }, [enabled, latest]);
  return ref;
}

function useLatest(onDismiss: Dismiss): RefObject<Dismiss> {
  const latest = useRef(onDismiss);
  useEffect(() => {
    latest.current = onDismiss;
  });
  return latest;
}
