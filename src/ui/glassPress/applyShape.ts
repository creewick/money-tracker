import type { PressShape } from './PressShape';

const SCALE_DIGITS = 4;
const SHIFT_DIGITS = 2;

export function applyShape(style: CSSStyleDeclaration, [sx, sy, tx, ty]: PressShape): void {
  style.setProperty('scale', `${sx.toFixed(SCALE_DIGITS)} ${sy.toFixed(SCALE_DIGITS)}`);
  style.setProperty(
    'transform',
    `translate(${tx.toFixed(SHIFT_DIGITS)}px, ${ty.toFixed(SHIFT_DIGITS)}px)`,
  );
}
