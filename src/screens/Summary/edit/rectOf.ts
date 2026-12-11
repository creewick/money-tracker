export function rectOf(ref: React.RefObject<HTMLElement | null>): () => DOMRect | undefined {
  return () => ref.current?.getBoundingClientRect();
}
