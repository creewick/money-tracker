import type { IndicatorBox } from './IndicatorBox';

const OVERSHOOT_PX = 4;

type Vars = Record<string, string>;

export function flowVars(from: IndicatorBox, to: IndicatorBox): Vars {
  const parts = { from, span: spanBox(from, to), past: pastBox(from, to), to };
  return Object.entries(parts).reduce<Vars>(
    (vars, [name, box]) => ({ ...vars, ...boxVars(name, box) }),
    {},
  );
}

function boxVars(name: string, box: IndicatorBox): Vars {
  return {
    [`--${name}-left`]: `${String(box.left)}px`,
    [`--${name}-width`]: `${String(box.width)}px`,
  };
}

function spanBox(from: IndicatorBox, to: IndicatorBox): IndicatorBox {
  const left = Math.min(from.left, to.left);
  return { left, width: Math.max(from.left + from.width, to.left + to.width) - left };
}

function pastBox(from: IndicatorBox, to: IndicatorBox): IndicatorBox {
  return { ...to, left: to.left + Math.sign(to.left - from.left) * OVERSHOOT_PX };
}
