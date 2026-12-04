import { useEffect, useRef } from 'react';

export function useOnFirstOpen(open: boolean, load: () => Promise<void>): void {
  const loaded = useRef(false);
  useEffect(() => {
    if (!open || loaded.current) return;
    loaded.current = true;
    void load();
  }, [open, load]);
}
