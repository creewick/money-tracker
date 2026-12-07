import { describe, expect, it } from 'vitest';
import { effectiveCategories } from '../../../domain/categories/effectiveCategories';
import { EMPTY_CATEGORY_SETTINGS } from '../../../domain/categories/EMPTY_CATEGORY_SETTINGS';
import { findPaletteColor } from '../../../domain/palette/findPaletteColor';
import { categoryLookup } from '../../../ui/categoryLookup';
import { foodGlow } from './foodGlow';

const categories = effectiveCategories(EMPTY_CATEGORY_SETTINGS);
const hueOf = (id: string): number => findPaletteColor(categoryLookup(categories)(id).color).hue;

describe('foodGlow', () => {
  it('takes the groceries color when food is mostly at home', () => {
    expect(foodGlow(0.2, categories).hue).toBe(hueOf('groceries'));
  });

  it('takes the delivery color when food is mostly out', () => {
    expect(foodGlow(0.8, categories).hue).toBe(hueOf('delivery'));
  });
});
