export function touchHandlers(onTouch: () => void): {
  onPointerDown: () => void;
  onPointerUp: () => void;
} {
  return { onPointerDown: onTouch, onPointerUp: onTouch };
}
