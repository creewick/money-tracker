import { describe, expect, it } from 'vitest';
import { sortByIds } from './sortByIds';

describe('sortByIds', () => {
  it('follows the order and keeps unlisted items at the end', () => {
    const items = [{ id: 'a' }, { id: 'new' }, { id: 'b' }];
    expect(sortByIds(items, ['b', 'a']).map(({ id }) => id)).toEqual(['b', 'a', 'new']);
  });
});
