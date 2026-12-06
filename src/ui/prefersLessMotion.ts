const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)';

export function prefersLessMotion(): boolean {
  return (
    document.documentElement.dataset.reduceMotion === 'on' ||
    window.matchMedia(REDUCED_MOTION_QUERY).matches
  );
}
