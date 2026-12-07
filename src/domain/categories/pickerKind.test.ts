import { describe, expect, it } from 'vitest';
import { BUILTIN_CATEGORIES } from './BUILTIN_CATEGORIES';
import { pickerKind } from './pickerKind';

describe('pickerKind', () => {
  it('follows the current category, or the amount for a system one', () => {
    expect(pickerKind(BUILTIN_CATEGORIES, { currentId: 'cafe', amount: 100 })).toBe('expense');
    expect(pickerKind(BUILTIN_CATEGORIES, { currentId: 'own', amount: 100 })).toBe('income');
    expect(pickerKind(BUILTIN_CATEGORIES, { currentId: 'none', amount: -100 })).toBe('expense');
  });
});
