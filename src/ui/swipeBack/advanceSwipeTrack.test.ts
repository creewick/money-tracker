import { describe, expect, it } from 'vitest';
import { advanceSwipeTrack } from './advanceSwipeTrack';
import type { SwipeTrack } from './SwipeTrack';

const start = { x: 0, y: 0, time: 0 };
const fresh: SwipeTrack = { start, last: start, velocity: 0, axis: 'pending' };

describe('advanceSwipeTrack', () => {
  it('считает скорость по последнему отрезку', () => {
    const track = advanceSwipeTrack(fresh, { x: 30, y: 2, time: 20 });
    expect(track.velocity).toBe(1.5);
    expect(track.axis).toBe('back');
  });

  it('не меняет уже выбранное направление', () => {
    const vertical: SwipeTrack = { ...fresh, axis: 'other' };
    expect(advanceSwipeTrack(vertical, { x: 80, y: 0, time: 10 }).axis).toBe('other');
  });

  it('сохраняет прежнюю скорость, если время не сдвинулось', () => {
    const moving: SwipeTrack = { ...fresh, velocity: 0.7 };
    expect(advanceSwipeTrack(moving, { x: 5, y: 0, time: 0 }).velocity).toBe(0.7);
  });
});
