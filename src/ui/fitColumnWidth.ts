import { scaledColumnMin } from './scaledColumnMin';

const BREATHING = 1.05;
const PADDING = 2;

export function fitColumnWidth(widths: readonly number[]): number {
  return Math.ceil(Math.max(scaledColumnMin(), ...widths) * BREATHING) + PADDING;
}
