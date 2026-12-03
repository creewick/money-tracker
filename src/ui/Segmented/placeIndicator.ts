const PRESSED = '[aria-pressed="true"]';

export function placeIndicator(group: HTMLElement | null): void {
  const pressed = group?.querySelector<HTMLElement>(PRESSED);
  if (group === null || pressed === null || pressed === undefined) return;
  group.style.setProperty('--ind-left', `${String(pressed.offsetLeft)}px`);
  group.style.setProperty('--ind-width', `${String(pressed.offsetWidth)}px`);
}
