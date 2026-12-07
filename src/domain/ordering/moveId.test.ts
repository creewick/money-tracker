import { describe, expect, it } from 'vitest';
import { moveId } from './moveId';

describe('moveId', () => {
  it('moves an id to the place of another one', () => {
    expect(moveId(['a', 'b', 'c'], { from: 'a', to: 'c' })).toEqual(['b', 'c', 'a']);
    expect(moveId(['a', 'b', 'c'], { from: 'c', to: 'a' })).toEqual(['c', 'a', 'b']);
  });

  it('keeps the order for an unknown id', () => {
    expect(moveId(['a', 'b'], { from: 'a', to: 'x' })).toEqual(['a', 'b']);
  });
});
