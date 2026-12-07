import { describe, expect, it } from 'vitest';
import { EXPAND_SLOT } from './EXPAND_SLOT';
import { gridSlots } from './gridSlots';

describe('gridSlots', () => {
  it('ends a cut row with the arrow', () => {
    expect(gridSlots(['a', 'b', 'c'], 'a', 2)).toEqual(['a', EXPAND_SLOT]);
    expect(gridSlots(['a', 'b'], 'a', 2)).toEqual(['a', 'b']);
  });
});
