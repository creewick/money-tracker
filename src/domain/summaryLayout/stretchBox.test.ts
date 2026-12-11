import { describe, expect, it } from 'vitest';
import { stretchBox } from './stretchBox';

const BOX = { left: 10, top: 20, width: 100, height: 90 };
const GRID = { step: { width: 80, height: 80 }, gap: 10 };

describe('stretchBox', () => {
  it('тянет размер за указателем', () => {
    expect(stretchBox(BOX, { dx: 5, dy: -2 }, GRID)).toEqual({ ...BOX, width: 105, height: 88 });
  });

  it('не уже одной клетки и не шире двух', () => {
    const small = stretchBox(BOX, { dx: -500, dy: -500 }, GRID);
    const big = stretchBox(BOX, { dx: 500, dy: 500 }, GRID);
    expect([small.width, small.height]).toEqual([70, 70]);
    expect([big.width, big.height]).toEqual([150, 150]);
  });
});
