import { describe, expect, it } from 'vitest';
import { sortMerchantsByName } from './sortMerchantsByName';

const merchant = (name: string) => ({ key: name, name, count: 1, categoryId: 'none' });

describe('sortMerchantsByName', () => {
  it('sorts alphabetically ignoring case', () => {
    const sorted = sortMerchantsByName(['Test B', 'test a', 'Тест'].map(merchant));
    expect(sorted.map(({ name }) => name)).toEqual(['Тест', 'test a', 'Test B']);
  });
});
