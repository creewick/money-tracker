const AHEAD = '1500px 0px';

/** Вызывает `onNear`, когда элемент подходит к экрану на `AHEAD`; возвращает отписку. */
export function observeNear(node: Element, onNear: () => void): () => void {
  const observer = new IntersectionObserver(
    (entries) => {
      if (entries.some((entry) => entry.isIntersecting)) onNear();
    },
    { rootMargin: AHEAD },
  );
  observer.observe(node);
  return observer.disconnect.bind(observer);
}
