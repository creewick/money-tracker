import { describe, expect, it } from 'vitest';
import { EMPTY_SUMMARY_LAYOUT } from '../../domain/summaryLayout/EMPTY_SUMMARY_LAYOUT';
import { arrangeCards } from './arrangeCards';

const entries = [
  { id: 'a', card: { title: 'A' } },
  { id: 'b', card: null },
  { id: 'c', card: { title: 'C' } },
];

describe('arrangeCards', () => {
  it('skips cards that have nothing to show', () => {
    expect(arrangeCards(entries, EMPTY_SUMMARY_LAYOUT).map(({ id }) => id)).toEqual(['a', 'c']);
  });

  it('orders by the layout and marks the hidden ones', () => {
    const arranged = arrangeCards(entries, {
      ...EMPTY_SUMMARY_LAYOUT,
      order: ['c', 'a'],
      hidden: ['a'],
    });
    expect(arranged.map(({ id, hidden }) => [id, hidden])).toEqual([
      ['c', false],
      ['a', true],
    ]);
  });

  it('gives a card its saved size and wide by default', () => {
    const layout = { ...EMPTY_SUMMARY_LAYOUT, sizes: { c: 'small' } as const };
    expect(arrangeCards(entries, layout).map(({ size }) => size)).toEqual(['wide', 'small']);
  });
});
