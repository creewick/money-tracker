import { describe, expect, it } from 'vitest';
import { lineNumbers } from './lineNumbers';

describe('lineNumbers', () => {
  it('numbers words by the line they stand on', () => {
    expect(lineNumbers([0, 0, 29, 29, 58])).toEqual([0, 0, 1, 1, 2]);
  });
});
