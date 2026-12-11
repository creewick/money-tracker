import { describe, expect, it } from 'vitest';
import { allowedSizes } from './allowedSizes';
import { fitCardSize } from './fitCardSize';
import { nextCardSize } from './nextCardSize';

describe('fitCardSize', () => {
  it('оставляет допустимый размер', () => {
    expect(fitCardSize('payday', 'wide')).toBe('wide');
    expect(fitCardSize('balance', 'large')).toBe('large');
  });

  it('урезает недопустимый до самого большого из разрешённых', () => {
    expect(fitCardSize('payday', 'large')).toBe('wide');
  });

  it('нажатие по кругу идёт только по допустимым размерам', () => {
    expect(nextCardSize('wide', allowedSizes('payday'))).toBe('small');
    expect(nextCardSize('wide', allowedSizes('balance'))).toBe('large');
  });
});
