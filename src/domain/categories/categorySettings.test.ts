import { describe, expect, it } from 'vitest';
import type { StatementOperation } from '../statement/StatementOperation';
import { categoryOf } from './categoryOf';
import { createCategory } from './createCategory';
import { deleteCategory } from './deleteCategory';
import { deletedBuiltinCategories } from './deletedBuiltinCategories';
import { editCategory } from './editCategory';
import { effectiveCategories } from './effectiveCategories';
import { EMPTY_CATEGORY_SETTINGS } from './EMPTY_CATEGORY_SETTINGS';
import { restoreCategory } from './restoreCategory';

const coffee: StatementOperation = {
  key: 'k',
  date: '2026-06-15',
  amount: -100,
  type: 'buy',
  merchant: 'TEST COFFEE',
  note: '',
};

describe('category settings', () => {
  it('starts with the builtin categories', () => {
    const categories = effectiveCategories(EMPTY_CATEGORY_SETTINGS);
    expect(categories.find((c) => c.id === 'cafe')).toMatchObject({
      name: 'Кафе и рестораны',
      builtin: true,
    });
    expect(categories.filter((c) => c.required).map((c) => c.id)).toEqual([
      'groceries',
      'transport',
      'health',
      'household',
      'home',
    ]);
  });

  it('keeps the edits of a builtin category apart from its defaults', () => {
    const settings = editCategory(EMPTY_CATEGORY_SETTINGS, 'cafe', {
      color: 'blue',
      required: true,
    });
    expect(settings.edits).toEqual({ cafe: { color: 'blue', required: true } });
    expect(effectiveCategories(settings).find((c) => c.id === 'cafe')).toMatchObject({
      color: 'blue',
      required: true,
      name: 'Кафе и рестораны',
    });
  });

  it('sends the operations of a deleted builtin category to «Без категории»', () => {
    const settings = deleteCategory(EMPTY_CATEGORY_SETTINGS, 'cafe');
    expect(categoryOf(coffee, effectiveCategories(EMPTY_CATEGORY_SETTINGS))).toBe('cafe');
    expect(categoryOf(coffee, effectiveCategories(settings))).toBe('none');
  });

  it('creates, edits and deletes a category of its own', () => {
    const [created, category] = createCategory(EMPTY_CATEGORY_SETTINGS, {
      kind: 'expense',
      id: 'c1',
    });
    expect(category).toMatchObject({ id: 'c1', kind: 'expense', builtin: false });
    const renamed = editCategory(created, 'c1', { name: 'Хобби' });
    expect(effectiveCategories(renamed).at(-1)).toMatchObject({ id: 'c1', name: 'Хобби' });
    expect(deleteCategory(renamed, 'c1')).toEqual(EMPTY_CATEGORY_SETTINGS);
  });

  it('suggests deleted builtin categories of the same kind with their edits, and brings one back', () => {
    const edited = editCategory(EMPTY_CATEGORY_SETTINGS, 'cafe', { color: 'blue' });
    const deleted = deleteCategory(deleteCategory(edited, 'cafe'), 'salary');
    expect(deletedBuiltinCategories(deleted, 'expense')).toMatchObject([
      { id: 'cafe', color: 'blue' },
    ]);
    expect(deletedBuiltinCategories(deleted, 'income').map((c) => c.id)).toEqual(['salary']);
    const restored = restoreCategory(deleted, 'cafe');
    expect(categoryOf(coffee, effectiveCategories(restored))).toBe('cafe');
    expect(effectiveCategories(restored).find((c) => c.id === 'cafe')?.color).toBe('blue');
  });
});
