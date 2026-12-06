import type { LinesBox } from './LinesBox';

export function linesViewBox({ left, width }: LinesBox, height: number): string {
  return `${String(left)} 0 ${String(width)} ${String(height)}`;
}
