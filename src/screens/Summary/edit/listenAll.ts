type Entry = { type: string; handler: EventListener; options?: AddEventListenerOptions };

export function listenAll(entries: readonly Entry[]): () => void {
  entries.forEach(({ type, handler, options }) => {
    window.addEventListener(type, handler, options);
  });
  return () => {
    entries.forEach(({ type, handler }) => {
      window.removeEventListener(type, handler);
    });
  };
}
