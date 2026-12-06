import { rowBoundary } from './rowBoundary';

type Placement = { y: number; anchors: readonly number[]; columnYs: readonly number[] };

export function rowIndexOf({ y, anchors, columnYs }: Placement): number {
  const below = anchors.findIndex((anchor) => anchor < y);
  if (below === -1) return anchors.length - 1;
  const upper = anchors[below - 1];
  const lower = anchors[below];
  if (upper === undefined || lower === undefined) return 0;
  return y > rowBoundary(upper, lower, columnYs) ? below - 1 : below;
}
