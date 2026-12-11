import { describe, expect, it } from 'vitest';
import { arrangeIds } from './arrangeIds';
import { EMPTY_SUMMARY_LAYOUT } from './EMPTY_SUMMARY_LAYOUT';
import { moveCardTo } from './moveCardTo';
import { toggleCardHidden } from './toggleCardHidden';

const IDS = ['a', 'b', 'c', 'd'];

describe('arrangeIds', () => {
  it('keeps the default order for an empty layout', () => {
    expect(arrangeIds(IDS, EMPTY_SUMMARY_LAYOUT)).toEqual(IDS);
  });

  it('follows the saved order, drops gone cards and appends new ones', () => {
    const layout = { order: ['c', 'gone', 'a'], hidden: [] };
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
    const layout = { order: [], hidden: ['b'] };
    expect(moveCardTo(layout, IDS, { from: 'a', to: 'd' }).hidden).toEqual(['b']);
  });

  it('ignores an unknown card', () => {
    expect(moveCardTo(EMPTY_SUMMARY_LAYOUT, IDS, { from: 'x', to: 'a' })).toBe(
      EMPTY_SUMMARY_LAYOUT,
    );
  });
});
