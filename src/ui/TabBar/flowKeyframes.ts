import type { IndicatorBox } from './IndicatorBox';

const SQUASH = 0.86;
const STRETCH = 1.04;
const SPREAD_AT = 0.42;
const SETTLE_AT = 0.78;
const OVERSHOOT_PX = 4;

export function flowKeyframes(from: IndicatorBox, to: IndicatorBox): Keyframe[] {
  const spread = frame(spanBox(from, to), SQUASH, SPREAD_AT);
  const settle = frame(pastBox(from, to), STRETCH, SETTLE_AT);
  return [frame(from, 1), spread, settle, frame(to, 1)];
}

function spanBox(from: IndicatorBox, to: IndicatorBox): IndicatorBox {
  const left = Math.min(from.left, to.left);
  return { left, width: Math.max(from.left + from.width, to.left + to.width) - left };
}

function pastBox(from: IndicatorBox, to: IndicatorBox): IndicatorBox {
  return { ...to, left: to.left + Math.sign(to.left - from.left) * OVERSHOOT_PX };
}

function frame(box: IndicatorBox, scaleY: number, offset?: number): Keyframe {
  const transform = `scaleY(${String(scaleY)})`;
  const keyframe = { left: `${String(box.left)}px`, width: `${String(box.width)}px`, transform };
  return offset === undefined ? keyframe : { ...keyframe, offset };
}
