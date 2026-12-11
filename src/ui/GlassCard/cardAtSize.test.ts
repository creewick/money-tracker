import { describe, expect, it } from 'vitest';
import { cardAtSize } from './cardAtSize';

const card = {
  title: 'Card',
  children: 'wide value',
  foot: 'wide foot',
  small: { children: 'small value' },
  large: { foot: 'large foot' },
};

describe('cardAtSize', () => {
  it('shows the card as it is when wide', () => {
    expect(cardAtSize(card)).toMatchObject({ children: 'wide value', foot: 'wide foot' });
  });

  it('is wide by default', () => {
    expect(cardAtSize(card).size).toBe('wide');
  });

  it('swaps in the small variant and drops the foot', () => {
    const small = cardAtSize({ ...card, size: 'small' });
    expect(small).toMatchObject({ children: 'small value', foot: undefined });
  });

  it('swaps in the large variant over the wide one', () => {
    const large = cardAtSize({ ...card, size: 'large' });
    expect(large).toMatchObject({ children: 'wide value', foot: 'large foot' });
  });
});
