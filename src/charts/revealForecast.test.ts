import { describe, expect, it } from 'vitest';
import { nextReveal } from './nextReveal';
import { passedAngle } from './passedAngle';

const start = { key: 'a', previous: -135, done: false };
const run = (angle: number, state = start) =>
  nextReveal(state, { key: 'a', angle, target: 60, forecast: 20 });

describe('passedAngle', () => {
  it('tells when a move crosses the mark', () => {
    expect(passedAngle(10, 30, 20)).toBe(true);
    expect(passedAngle(10, 15, 20)).toBe(false);
  });
});

describe('nextReveal', () => {
  it('keeps the forecast hidden until the mark has gone over its place', () => {
    expect(run(-100).done).toBe(false);
    expect(run(40, run(-100)).done).toBe(true);
  });

  it('keeps it shown while the mark bounces back', () => {
    const shown = run(70, run(10, run(-100)));
    expect(run(60, shown).done).toBe(true);
  });

  it('shows it when the run ends short of its place', () => {
    const reveal = nextReveal(start, { key: 'a', angle: 60, target: 60, forecast: 120 });
    expect(reveal.done).toBe(true);
  });

  it('starts hiding it again for a new run', () => {
    const next = nextReveal(
      { ...start, done: true },
      { key: 'b', angle: 60, target: -40, forecast: 20 },
    );
    expect(next.done).toBe(false);
  });
});
