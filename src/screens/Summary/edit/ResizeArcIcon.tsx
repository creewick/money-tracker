const ARC = 'M51.1 32.7A26 26 0 0 1 32.7 51.1';

export function ResizeArcIcon(): React.JSX.Element {
  return (
    <svg viewBox="0 0 52 52" aria-hidden="true">
      <path d={ARC} />
      <path d={ARC} />
    </svg>
  );
}
