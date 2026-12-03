import { toastState } from './toastState';

const VISIBLE_MS = 4000;

export function showToast(text: string, busy = false): void {
  const id = (toastState.get()?.id ?? 0) + 1;
  toastState.set({ text, busy, id });
  if (busy) return;
  window.setTimeout(() => {
    if (toastState.get()?.id === id) toastState.set(null);
  }, VISIBLE_MS);
}
