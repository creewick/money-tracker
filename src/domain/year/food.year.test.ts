import { describe, expect, it } from 'vitest';
import { DEFAULT_FOOD_SETTINGS } from '../food/DEFAULT_FOOD_SETTINGS';
import { categories } from './year.testing';
import { foodYear } from './foodYear';
import { foodYearLine } from './foodYearLine';
import { op } from './year.testing';

const withCategory = (date: string, amount: number, category: string) => ({
  ...op(date, -amount),
  category,
});

const operations = [
  withCategory('2026-02-03', 600, 'groceries'),
  withCategory('2026-07-03', 300, 'delivery'),
  withCategory('2026-09-03', 100, 'cafe'),
  withCategory('2025-03-03', 200, 'groceries'),
  withCategory('2025-03-04', 200, 'delivery'),
];
const source = { operations, categories, settings: DEFAULT_FOOD_SETTINGS };

describe('foodYear', () => {
  it('складывает еду года дома и вне дома, с долей вне дома', () => {
    const food = foodYear(source, '2026');
    expect(food.total).toBe(1000);
    expect(food.share).toBeCloseTo(0.4);
  });

  it('не считает обычную долю: точки сравнения у года нет', () => {
    expect(foodYear(source, '2026').usual).toBeNull();
  });
});

describe('foodYearLine', () => {
  it('пишет среднее за месяц и долю вне дома', () => {
    expect(foodYearLine(foodYear(source, '2026'), 4)).toContain('250');
    expect(foodYearLine(foodYear(source, '2027'), 4)).toBe('Трат на еду нет');
  });
});
