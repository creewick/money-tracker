import { Debouncer } from '../Debouncer';

export function idleDebouncer(setActive: (active: boolean) => void, delayMs: number): Debouncer {
  return new Debouncer(() => {
    setActive(false);
  }, delayMs);
}
