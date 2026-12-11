import { describe, expect, it } from 'vitest';
import { arrangeCards } from './arrangeCards';

const entries = [
  { id: 'a', card: { title: 'A' } },
  { id: 'b', card: null },
  { id: 'c', card: { title: 'C' } },
];

describe('arrangeCards', () => {
  it('skips cards that have nothing to show', () => {
    expect(arrangeCards(entries, { order: [], hidden: [] }).map(({ id }) => id)).toEqual([
      'a',
      'c',
    ]);
  });

  it('orders by the layout and marks the hidden ones', () => {
    const arranged = arrangeCards(entries, { order: ['c', 'a'], hidden: ['a'] });
    expect(arranged.map(({ id, hidden }) => [id, hidden])).toEqual([
      ['c', false],
      ['a', true],
    ]);
  });
});
