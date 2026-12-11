import { describe, expect, it } from 'vitest';
import type { CategoryGridProps } from './CategoryGridProps';
import { isChosen } from './isChosen';

const base: CategoryGridProps = {
  items: ['a', 'b'],
  selected: 'a',
  onSelect: () => undefined,
  label: (id) => id,
  render: () => null,
};

describe('isChosen', () => {
  it('follows the single selection by default', () => {
    expect(isChosen(base, 'a')).toBe(true);
    expect(isChosen(base, 'b')).toBe(false);
  });

  it('follows the chosen list when there is one', () => {
    expect(isChosen({ ...base, chosen: ['b'] }, 'b')).toBe(true);
    expect(isChosen({ ...base, chosen: ['b'] }, 'a')).toBe(false);
  });
});
