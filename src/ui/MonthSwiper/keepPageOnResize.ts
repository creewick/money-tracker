export function keepPageOnResize(element: HTMLElement | null, index: () => number): () => void {
  if (element === null) return () => undefined;
  const observer = new ResizeObserver(() => {
    element.scrollTo({ left: index() * element.clientWidth });
  });
  observer.observe(element);
  return observer.disconnect.bind(observer);
}
