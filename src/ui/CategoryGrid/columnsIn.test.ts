import { describe, expect, it } from 'vitest';
import { columnsIn } from './columnsIn';

describe('columnsIn', () => {
  it('counts the cells that fit with their gaps', () => {
    expect(columnsIn(330, 1)).toBe(7);
    expect(columnsIn(0, 1)).toBe(2);
  });

  it('fits fewer cells when the text size is larger', () => {
    expect(columnsIn(330, 1.5)).toBe(4);
  });
});
