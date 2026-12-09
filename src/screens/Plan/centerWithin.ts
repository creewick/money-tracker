export function centerWithin(button: HTMLElement, container: HTMLElement | null): number {
  const origin = container?.getBoundingClientRect().left ?? 0;
  const { left, width } = button.getBoundingClientRect();
  return left + width / 2 - origin;
}
