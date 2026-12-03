export type ElementSize = { width: number; height: number };

type OnSize = (size: ElementSize) => void;

export function observeSize(element: HTMLElement | null, onSize: OnSize): () => void {
  if (element === null) return () => undefined;
  const observer = new ResizeObserver(() => {
    onSize({ width: element.clientWidth, height: element.clientHeight });
  });
  observer.observe(element);
  return () => {
    observer.disconnect();
  };
}
