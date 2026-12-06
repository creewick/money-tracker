import { describe, expect, it } from 'vitest';
import { eatingOutShare } from './eatingOutShare';
import { foodCardLine } from './foodCardLine';
import { foodGaugeOf } from './foodGaugeOf';
import { foodMonth } from './foodMonth';
import { foodPerDay } from './foodPerDay';
import { foodTotal } from './foodTotal';
import { foodVerdict } from './foodVerdict';
import { categories, MONTH, monthOperations, spend } from './food.testing';
import { sumFood } from './sumFood';
import { sumFoodSums } from './sumFoodSums';
import { usualEatingOutShare } from './usualEatingOutShare';

const EARLIER = '2026-09';
const earlier = [spend(500, 'groceries', EARLIER), spend(500, 'delivery', EARLIER)];

describe('sumFood', () => {
  it('splits the month by the three food categories', () => {
    expect(sumFood(monthOperations, categories, MONTH)).toEqual({
      groceries: 600,
      delivery: 300,
      restaurants: 100,
    });
  });

  it('knows nothing of other months', () => {
    expect(foodTotal(sumFood(earlier, categories, MONTH))).toBe(0);
  });
});

describe('shares', () => {
  it('eating out is delivery and restaurants against all food', () => {
    expect(eatingOutShare({ groceries: 600, delivery: 300, restaurants: 100 })).toBeCloseTo(0.4);
  });

  it('has no share without spending', () => {
    expect(eatingOutShare({ groceries: 0, delivery: 0, restaurants: 0 })).toBeNull();
  });

  it('takes the usual share from earlier months together', () => {
    expect(usualEatingOutShare(earlier, categories, MONTH)).toBeCloseTo(0.5);
  });

  it('has no usual share without earlier months', () => {
    expect(usualEatingOutShare(monthOperations, categories, MONTH)).toBeNull();
  });

  it('adds sums up', () => {
    const one = { groceries: 1, delivery: 2, restaurants: 3 };
    expect(sumFoodSums([one, one])).toEqual({ groceries: 2, delivery: 4, restaurants: 6 });
  });
});

describe('foodMonth', () => {
  const food = foodMonth({
    operations: [...monthOperations, ...earlier],
    categories,
    month: MONTH,
  });

  it('collects the sums, the total and both shares', () => {
    expect(food).toMatchObject({ total: 1000, usual: 0.5 });
    expect(food.share).toBeCloseTo(0.4);
  });

  it('turns into gauge data with delivery part of eating out', () => {
    expect(foodGaugeOf(food).delivery).toBeCloseTo(0.75);
  });

  it('keeps the gauge at an even half without spending', () => {
    const none = foodMonth({ operations: [], categories, month: MONTH });
    expect(foodGaugeOf(none)).toEqual({ share: 0.5, delivery: 1, usual: null });
  });

  it('says it is as usual within the tolerance', () => {
    expect(foodVerdict({ ...food, usual: 0.42 })).toEqual({
      title: 'Как обычно',
      sub: 'Вне дома 40%, обычно 42%',
    });
  });

  it('says more at home or out against the usual', () => {
    expect(foodVerdict({ ...food, usual: 0.1 }).title).toBe('Больше вне дома');
    expect(foodVerdict({ ...food, usual: 0.9 }).title).toBe('Больше дома');
  });

  it('judges by an even half without the usual share', () => {
    expect(foodVerdict({ ...food, usual: null })).toEqual({
      title: 'Больше дома',
      sub: 'Вне дома 40%',
    });
  });

  it('has nothing to say without food spending', () => {
    const none = foodMonth({ operations: [], categories, month: MONTH });
    expect(foodVerdict(none).title).toBe('Трат на еду нет');
  });
});

describe('foodPerDay', () => {
  it('rounds a day to hundreds', () => {
    expect(foodPerDay(3100, 10)).toBe(300);
  });

  it('is nothing without days', () => {
    expect(foodPerDay(3100, 0)).toBe(0);
  });
});

describe('foodCardLine', () => {
  it('говорит траты в день и долю еды вне дома', () => {
    const food = foodMonth({ operations: monthOperations, categories, month: MONTH });
    expect(foodCardLine(food, 10)).toBe('100\u00a0₸ в\u00a0день, еда вне дома 40%');
  });

  it('без трат на еду сообщает об этом', () => {
    const food = foodMonth({ operations: [], categories, month: MONTH });
    expect(foodCardLine(food, 10)).toBe('Трат на еду пока нет');
  });
});
