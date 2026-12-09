import { describe, expect, it } from 'vitest';
import { EMPTY_CATEGORY_SETTINGS } from './EMPTY_CATEGORY_SETTINGS';
import { effectiveCategories } from './effectiveCategories';
import { isShownInTrends } from './isShownInTrends';

const shown = (id: string, edits = {}): boolean => {
  const settings = { ...EMPTY_CATEGORY_SETTINGS, edits };
  const category = effectiveCategories(settings).find((c) => c.id === id);
  return category !== undefined && isShownInTrends(category);
};

describe('hidden in trends by default', () => {
  it.each(['home', 'travel', 'subscriptions'])('%s is off by default', (id) => {
    expect(shown(id)).toBe(false);
  });

  it('keeps other categories on', () => {
    expect(shown('groceries')).toBe(true);
  });

  it('lets the user switch a default-off category on', () => {
    expect(shown('home', { home: { showInTrends: true } })).toBe(true);
  });
});
