import { describe, expect, it } from 'vitest';
import { GAUGE_MOTION_END } from './GAUGE_MOTION';
import { gaugeAngleAt } from './gaugeAngleAt';
import { gaugeArc } from './gaugeArc';
import { gaugeHue } from './gaugeHue';
import { gaugeOvershoot } from './gaugeOvershoot';
import { gaugeStartAngle } from './gaugeStartAngle';
import { shareAngle } from './shareAngle';

describe('gauge', () => {
  it('starts from the end across from its place', () => {
    expect(gaugeStartAngle(40)).toBe(-135);
    expect(gaugeStartAngle(-40)).toBe(135);
  });

  it('flies past its place and settles exactly on it', () => {
    const run = { from: -135, to: 40 };
    const peak = Math.max(...[0.3, 0.38, 0.45].map((t) => gaugeAngleAt(t, run)));
    expect(peak).toBeGreaterThan(40);
    expect(gaugeAngleAt(0, run)).toBe(-135);
    expect(gaugeAngleAt(GAUGE_MOTION_END, run)).toBe(40);
  });

  it('keeps the overshoot inside the room left at the end of the ring', () => {
    expect(gaugeOvershoot(-135, 0)).toBeCloseTo(0.22);
    expect(gaugeOvershoot(-135, 130)).toBeLessThan(0.05);
    expect(gaugeOvershoot(50, 50)).toBe(0);
  });

  it('turns a share into an angle, never past the ends', () => {
    expect(shareAngle(0.5)).toBe(67.5);
    expect(shareAngle(-3)).toBe(-135);
  });

  it('draws nothing for an arc too short to see', () => {
    expect(gaugeArc(-135, -135)).toBe('');
    expect(gaugeArc(-135, 0)).toContain('A 50 50');
  });

  it('shifts the mark colour from blue at the start to green at the end', () => {
    expect(gaugeHue(-135)).toBe(255);
    expect(gaugeHue(135)).toBe(145);
  });
});
