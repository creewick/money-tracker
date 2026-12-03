export function observeChildren(element: HTMLElement, onResize: () => void): () => void {
  const observer = new ResizeObserver(onResize);
  for (const child of [element, ...Array.from(element.children)]) observer.observe(child);
  return observer.disconnect.bind(observer);
}
