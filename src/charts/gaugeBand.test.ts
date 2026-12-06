import { describe, expect, it } from 'vitest';
import { foodAngle } from './foodAngle';
import { foodBands } from './foodBands';
import { gaugeBand } from './gaugeBand';

describe('foodAngle', () => {
  it('puts the mark at the right end with no eating out and at the left with all', () => {
    expect(foodAngle(0)).toBe(135);
    expect(foodAngle(1)).toBe(-135);
    expect(foodAngle(0.5)).toBe(0);
  });
});

describe('foodBands', () => {
  it('leaves a gap where delivery gives way to restaurants', () => {
    const { delivery, restaurants } = foodBands(0, 0.5);
    expect(restaurants.from - delivery.to).toBe(3);
    expect(delivery.round).toBe(false);
  });

  it('rounds the delivery end when there are no restaurants', () => {
    expect(foodBands(0, 1).delivery).toEqual({ from: 0, to: 135, round: true });
  });

  it('starts restaurants at the mark when there is no delivery', () => {
    expect(foodBands(0, 0).restaurants.from).toBe(0);
  });
});

describe('gaugeBand', () => {
  it('draws nothing for a sliver', () => {
    expect(gaugeBand({ from: 10, to: 10.1, round: true })).toBe('');
  });

  it('closes a band as a path', () => {
    expect(gaugeBand({ from: 0, to: 90, round: false })).toMatch(/^M .* Z$/);
  });

  it('ends a round band with a half circle', () => {
    expect(gaugeBand({ from: 0, to: 90, round: true })).toContain('A 8 8 0 0 1');
  });
});
