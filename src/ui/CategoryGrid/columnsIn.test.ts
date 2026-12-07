import { describe, expect, it } from 'vitest';
import { columnsIn } from './columnsIn';

describe('columnsIn', () => {
  it('counts the cells that fit with their gaps', () => {
    expect(columnsIn(330)).toBe(7);
    expect(columnsIn(0)).toBe(2);
  });
});
