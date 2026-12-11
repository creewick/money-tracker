import { describe, expect, it } from 'vitest';
import { arrangeIds } from './arrangeIds';
import { EMPTY_SUMMARY_LAYOUT } from './EMPTY_SUMMARY_LAYOUT';
import { cardSizeOf } from './cardSizeOf';
import { moveCardTo } from './moveCardTo';
import { nextCardSize } from './nextCardSize';
import { resizeCard } from './resizeCard';
import { sizeAfterDrag } from './sizeAfterDrag';
import { toggleCardHidden } from './toggleCardHidden';

const IDS = ['a', 'b', 'c', 'd'];

describe('arrangeIds', () => {
  it('keeps the default order for an empty layout', () => {
    expect(arrangeIds(IDS, EMPTY_SUMMARY_LAYOUT)).toEqual(IDS);
  });

  it('follows the saved order, drops gone cards and appends new ones', () => {
    const layout = { ...EMPTY_SUMMARY_LAYOUT, order: ['c', 'gone', 'a'] };
    expect(arrangeIds(IDS, layout)).toEqual(['c', 'a', 'b', 'd']);
  });
});

describe('toggleCardHidden', () => {
  it('hides a card and brings it back', () => {
    const hidden = toggleCardHidden(EMPTY_SUMMARY_LAYOUT, 'b');
    expect(hidden.hidden).toEqual(['b']);
    expect(toggleCardHidden(hidden, 'b').hidden).toEqual([]);
  });
});

describe('moveCardTo', () => {
  it('moves a card down to the place of another', () => {
    expect(moveCardTo(EMPTY_SUMMARY_LAYOUT, IDS, { from: 'a', to: 'c' }).order).toEqual([
      'b',
      'c',
      'a',
      'd',
    ]);
  });

  it('moves a card up', () => {
    expect(moveCardTo(EMPTY_SUMMARY_LAYOUT, IDS, { from: 'd', to: 'b' }).order).toEqual([
      'a',
      'd',
      'b',
      'c',
    ]);
  });

  it('keeps the hidden cards', () => {
    const layout = { ...EMPTY_SUMMARY_LAYOUT, hidden: ['b'] };
    expect(moveCardTo(layout, IDS, { from: 'a', to: 'd' }).hidden).toEqual(['b']);
  });

  it('ignores an unknown card', () => {
    expect(moveCardTo(EMPTY_SUMMARY_LAYOUT, IDS, { from: 'x', to: 'a' })).toBe(
      EMPTY_SUMMARY_LAYOUT,
    );
  });
});

describe('card sizes', () => {
  it('shows a card wide until it is resized', () => {
    expect(cardSizeOf(EMPTY_SUMMARY_LAYOUT, 'a')).toBe('wide');
    const small = resizeCard(EMPTY_SUMMARY_LAYOUT, 'a', 'small');
    expect(cardSizeOf(small, 'a')).toBe('small');
    expect(cardSizeOf(small, 'b')).toBe('wide');
  });

  it('cycles through the sizes', () => {
    expect(nextCardSize('small')).toBe('wide');
    expect(nextCardSize('wide')).toBe('large');
    expect(nextCardSize('large')).toBe('small');
  });
});

describe('sizeAfterDrag', () => {
  const step = { width: 100, height: 100 };

  it('grows towards the pulled corner', () => {
    expect(sizeAfterDrag('small', { dx: 100, dy: 0 }, step)).toBe('wide');
    expect(sizeAfterDrag('wide', { dx: 0, dy: 100 }, step)).toBe('large');
    expect(sizeAfterDrag('small', { dx: 100, dy: 100 }, step)).toBe('large');
  });

  it('shrinks when pulled back', () => {
    expect(sizeAfterDrag('large', { dx: 0, dy: -100 }, step)).toBe('wide');
    expect(sizeAfterDrag('wide', { dx: -100, dy: 0 }, step)).toBe('small');
    expect(sizeAfterDrag('large', { dx: -100, dy: -100 }, step)).toBe('small');
  });

  it('keeps the size for a small pull and never grows past large', () => {
    expect(sizeAfterDrag('wide', { dx: 30, dy: 20 }, step)).toBe('wide');
    expect(sizeAfterDrag('large', { dx: 500, dy: 500 }, step)).toBe('large');
  });
});
