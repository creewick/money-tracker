import type { Band } from './Band';
import { DONUT_RING } from './DONUT_RING';

const PERCENT = 100;
const MARGIN = 0.05;

export function bandAngles(start: number, length: number): Band {
  const from = (start / PERCENT) * 2 * Math.PI;
  const span = (length / PERCENT) * 2 * Math.PI;
  const fits = Math.min((DONUT_RING.inner * span) / 2, (DONUT_RING.outer * span) / 2) - MARGIN;
  const corner = Math.max(0, Math.min(DONUT_RING.corner, fits));
  return { from, to: from + span, corner, large: span > Math.PI ? 1 : 0 };
}
