import { describe, expect, it } from 'vitest';
import { nextCategoryId } from './nextCategoryId';

describe('nextCategoryId', () => {
  it('picks another category', () => {
    expect(nextCategoryId('cafe', 'health')).toBe('health');
  });

  it('falls back to uncategorized when the current category is picked again', () => {
    expect(nextCategoryId('cafe', 'cafe')).toBe('none');
    expect(nextCategoryId('debt', 'debt')).toBe('none');
  });
});
