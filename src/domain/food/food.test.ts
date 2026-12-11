import { describe, expect, it } from 'vitest';
import { toggleFoodSide } from './toggleFoodSide';
import { assignFoodSide } from './assignFoodSide';
import { DEFAULT_FOOD_SETTINGS } from './DEFAULT_FOOD_SETTINGS';
import { eatingOutShare } from './eatingOutShare';
import { foodCardLine } from './foodCardLine';
import { foodGaugeOf } from './foodGaugeOf';
import { foodMonth } from './foodMonth';
import { foodPerDay } from './foodPerDay';
import { foodTotal } from './foodTotal';
import { foodVerdict } from './foodVerdict';
import { MONTH, monthOperations, sourceOf, spend } from './food.testing';
import { foodSideOfCategory } from './foodSideOfCategory';
import { sumFood } from './sumFood';
import { sumFoodSums } from './sumFoodSums';
import { usualEatingOutShare } from './usualEatingOutShare';

const EARLIER = '2026-09';
const earlier = [spend(500, 'groceries', EARLIER), spend(500, 'delivery', EARLIER)];

describe('sumFood', () => {
  it('splits the month by the chosen food categories', () => {
    expect(sumFood(sourceOf(monthOperations), MONTH)).toEqual({
      home: [{ categoryId: 'groceries', amount: 600 }],
      out: [
        { categoryId: 'delivery', amount: 300 },
        { categoryId: 'cafe', amount: 100 },
      ],
    });
  });

  it('knows nothing of other months', () => {
    expect(foodTotal(sumFood(sourceOf(earlier), MONTH))).toBe(0);
  });
});

describe('shares', () => {
  it('eating out is delivery and restaurants against all food', () => {
    expect(eatingOutShare(sumFood(sourceOf(monthOperations), MONTH))).toBeCloseTo(0.4);
  });

  it('has no share without spending', () => {
    expect(eatingOutShare({ home: [], out: [] })).toBeNull();
  });

  it('takes the usual share from earlier months together', () => {
    expect(usualEatingOutShare(sourceOf(earlier), MONTH)).toBeCloseTo(0.5);
  });

  it('has no usual share without earlier months', () => {
    expect(usualEatingOutShare(sourceOf(monthOperations), MONTH)).toBeNull();
  });

  it('adds sums up', () => {
    const one = { home: [{ categoryId: 'groceries', amount: 1 }], out: [] };
    expect(sumFoodSums([one, one])).toEqual({
      home: [{ categoryId: 'groceries', amount: 2 }],
      out: [],
    });
  });
});

describe('foodMonth', () => {
  const food = foodMonth(sourceOf([...monthOperations, ...earlier]), MONTH);

  it('collects the sums, the total and both shares', () => {
    expect(food).toMatchObject({ total: 1000, usual: 0.5 });
    expect(food.share).toBeCloseTo(0.4);
  });

  it('draws eating out as one band on the gauge', () => {
    expect(foodGaugeOf(food).delivery).toBe(1);
  });

  it('keeps the gauge at an even half without spending', () => {
    const none = foodMonth(sourceOf([]), MONTH);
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
    const none = foodMonth(sourceOf([]), MONTH);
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
    const food = foodMonth(sourceOf(monthOperations), MONTH);
    expect(foodCardLine(food, 10)).toBe('100\u00a0₸ в\u00a0день, еда вне дома 40%');
  });

  it('без трат на еду сообщает об этом', () => {
    const food = foodMonth(sourceOf([]), MONTH);
    expect(foodCardLine(food, 10)).toBe('Трат на еду пока нет');
  });
});

describe('food settings', () => {
  it('moves a category from one side to the other', () => {
    const moved = assignFoodSide(DEFAULT_FOOD_SETTINGS, { categoryId: 'cafe', side: 'home' });
    expect(moved).toEqual({ home: ['groceries', 'cafe'], out: ['delivery'] });
  });

  it('stops counting a category', () => {
    const none = assignFoodSide(DEFAULT_FOOD_SETTINGS, { categoryId: 'delivery', side: 'none' });
    expect(foodSideOfCategory(none, 'delivery')).toBe('none');
  });

  it('toggles a category on its side and off again', () => {
    const added = toggleFoodSide(DEFAULT_FOOD_SETTINGS, { categoryId: 'games', side: 'home' });
    expect(added.home).toEqual(['groceries', 'games']);
    expect(toggleFoodSide(added, { categoryId: 'games', side: 'home' })).toEqual(
      DEFAULT_FOOD_SETTINGS,
    );
  });

  it('knows the side of a category', () => {
    expect(foodSideOfCategory(DEFAULT_FOOD_SETTINGS, 'cafe')).toBe('out');
  });
});
