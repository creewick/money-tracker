import { describe, expect, it } from 'vitest';
import { TREND_BARS } from './TREND_BARS';
import { trendBarRects } from './trendBarRects';

describe('trendBarRects', () => {
  it('ставит столбцы в ряд на всю ширину', () => {
    const { bars } = trendBarRects([1, 2, 3, 4], 2);
    const last = bars.at(-1);
    expect((last?.x ?? 0) + (last?.width ?? 0)).toBeCloseTo(TREND_BARS.width);
  });

  it('самый высокий столбец ниже верха на запас', () => {
    const { bars } = trendBarRects([10, 20], 10);
    expect(bars[1]?.height).toBeCloseTo(TREND_BARS.height / TREND_BARS.headroom);
  });

  it('нулевой столбец остаётся видимым', () => {
    expect(trendBarRects([0, 5], 3).bars[0]?.height).toBe(TREND_BARS.minHeight);
  });

  it('линия обычного лежит на высоте обычного значения', () => {
    const { bars, usualY } = trendBarRects([10, 10], 10);
    expect(usualY).toBeCloseTo(bars[0]?.y ?? 0);
  });

  it('рисует низкий график на том же основании', () => {
    const { bars } = trendBarRects([10, 10], 10, TREND_BARS.steadyHeight);
    const height = TREND_BARS.steadyHeight / TREND_BARS.headroom;
    expect(bars[0]?.height).toBeCloseTo(height);
    expect(bars[0]?.y).toBeCloseTo(TREND_BARS.height - height);
  });
});
