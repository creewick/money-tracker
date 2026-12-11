import type { ResizeGhost } from './ResizeGhost';

export function ghostScale({ box, base }: ResizeGhost): string {
  return `scale(${String(box.width / base.width)}, ${String(box.height / base.height)})`;
}
