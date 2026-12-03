export function closeOnOutsidePress(element: HTMLElement | null, close: () => void): () => void {
  const onPress = outsideHandler(element, close);
  document.addEventListener('pointerdown', onPress, true);
  window.addEventListener('blur', close);
  return () => {
    document.removeEventListener('pointerdown', onPress, true);
    window.removeEventListener('blur', close);
  };
}

function outsideHandler(
  element: HTMLElement | null,
  close: () => void,
): (event: PointerEvent) => void {
  return (event) => {
    if (event.target instanceof Node && element?.contains(event.target) !== true) close();
  };
}
