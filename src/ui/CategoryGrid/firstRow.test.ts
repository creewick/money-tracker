import { describe, expect, it } from 'vitest';
import { firstRow } from './firstRow';

const ids = ['a', 'b', 'c', 'd', 'e'];

describe('firstRow', () => {
  it('leaves a place for the expand arrow', () => {
    expect(firstRow(ids, 'a', 4)).toEqual(['a', 'b', 'c']);
  });

  it('keeps a hidden selected item in the row', () => {
    expect(firstRow(ids, 'e', 4)).toEqual(['a', 'b', 'e']);
  });

  it('shows everything when it fits', () => {
    expect(firstRow(ids, 'e', 5)).toEqual(ids);
  });
});
