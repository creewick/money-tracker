import { describe, expect, it } from 'vitest';
import { foodAngle } from './foodAngle';
import { foodBands } from './foodBands';
import { findFoodMarkSides } from './findFoodMarkSides';
import { gaugeEndCap } from './gaugeEndCap';

describe('foodAngle', () => {
  it('puts the mark at the right end with no eating out and at the left with all', () => {
    expect(foodAngle(0)).toBe(135);
    expect(foodAngle(1)).toBe(-135);
    expect(foodAngle(0.5)).toBe(0);
  });
});

describe('foodBands', () => {
  it('leaves a gap where delivery gives way to restaurants', () => {
    const plan = foodBands(0.5);
    expect(plan).toEqual({
      share: 0.5,
      gapAfterDelivery: 1.5,
      gapBeforeRestaurants: 1.5,
      cap: 'restaurants',
    });
  });

  it('rounds the delivery end when there are no restaurants', () => {
    expect(foodBands(1)).toEqual({
      share: 1,
      gapAfterDelivery: 0,
      gapBeforeRestaurants: 0,
      cap: 'delivery',
    });
  });

  it('starts restaurants at the mark when there is no delivery', () => {
    const plan = foodBands(0);
    expect(plan.share).toBe(0);
    expect(plan.gapBeforeRestaurants).toBe(0);
  });
});

describe('findFoodMarkSides', () => {
  it('changes colour once, when the mark crosses the middle', () => {
    const sides = findFoodMarkSides({ from: -135, to: 60 });
    expect(sides.first).toBe('delivery');
    expect(sides.last).toBe('groceries');
    expect(sides.cross).toBeGreaterThan(0);
  });

  it('keeps one colour when the mark stays on its side', () => {
    expect(findFoodMarkSides({ from: 20, to: 60 }).cross).toBeNull();
  });
});

describe('gaugeEndCap', () => {
  it('closes a half circle over the end of the dial', () => {
    expect(gaugeEndCap()).toMatch(/^M .* A 8 8 0 0 1 .* Z$/);
  });
});
