import { describe, expect, it } from 'vitest';
import { shapeBalanceLine } from './shapeBalanceLine';
import { valueRuns } from './valueRuns';

describe('valueRuns', () => {
  it('делит значения на непрерывные куски и отбрасывает одиночные точки', () => {
    expect(valueRuns([1, 2, null, 3, null, 4, 5])).toEqual([
      [
        { index: 0, value: 1 },
        { index: 1, value: 2 },
      ],
      [
        { index: 5, value: 4 },
        { index: 6, value: 5 },
      ],
    ]);
  });
});

describe('shapeBalanceLine', () => {
  it('без данных ничего не рисует', () => {
    expect(shapeBalanceLine({ fact: [null, null], forecast: [null, null] })).toBeNull();
  });

  it('рисует факт, прогноз и точку на последнем дне выписки', () => {
    const shape = shapeBalanceLine({ fact: [100, 50, null], forecast: [null, 50, 0] });
    expect(shape?.fact.lines).toEqual(['M0.0,5.0L68.0,30.0']);
    expect(shape?.forecast.lines).toEqual(['M68.0,30.0L136.0,55.0']);
    expect(shape?.fact.areas).toEqual(['M0.0,5.0L68.0,30.0L68.0,70L0.0,70Z']);
    expect(shape?.dot).toEqual({ x: 68, y: 30, share: 0.5 });
  });

  it('в конце месяца точки нет', () => {
    expect(shapeBalanceLine({ fact: [100, 50], forecast: [null, 50] })?.dot).toBeNull();
  });
});
