import { useEffect, useState } from 'react';

export function useDelayedOn(on: boolean, delayMs: number): boolean {
  const [settled, setSettled] = useState(on);
  useEffect(() => {
    const timer = window.setTimeout(setSettled, on ? delayMs : 0, on);
    return () => {
      window.clearTimeout(timer);
    };
  }, [on, delayMs]);
  return on && settled;
}
