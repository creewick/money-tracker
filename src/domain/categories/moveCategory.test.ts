import { describe, expect, it } from 'vitest';
import { effectiveCategories } from './effectiveCategories';
import { EMPTY_CATEGORY_SETTINGS } from './EMPTY_CATEGORY_SETTINGS';
import { moveCategory } from './moveCategory';

describe('moveCategory', () => {
  it('stores the new order of categories', () => {
    const moved = moveCategory(EMPTY_CATEGORY_SETTINGS, { from: 'transport', to: 'groceries' });
    const ids = effectiveCategories(moved).map(({ id }) => id);
    expect(ids.slice(0, 2)).toEqual(['transport', 'groceries']);
  });
});
