import type { Candidate } from './Candidate';

export function nextVariant({ variants }: Candidate, previous: number | undefined): number {
  const start = previous === undefined ? 0 : previous + 1;
  const order = variants.map((_, index) => (start + index) % variants.length);
  return order.find((index) => variants[index] !== null) ?? 0;
}
