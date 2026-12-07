import { describe, expect, it } from 'vitest';
import { readFreedomRows } from './readFreedomRows';

describe('readFreedomRows', () => {
  it('finds nothing without a table', () => {
    expect(readFreedomRows([])).toEqual([]);
  });
});
