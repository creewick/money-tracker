import { describe, expect, it } from 'vitest';
import { NBSP } from '../format/NBSP';
import { periodBalanceSentence } from './periodBalanceSentence';
import { categoryShift } from './categoryShift';
import { categoryShifts } from './categoryShifts';
import { periodChangeSentence } from './periodChangeSentence';
import type { PeriodFacts } from './PeriodFacts';
import { periodOverview } from './periodOverview';
import { periodHeadline } from './periodHeadline';
import { periodShiftSentence } from './periodShiftSentence';
import { periodTopSentence } from './periodTopSentence';

const facts: PeriodFacts = {
  totals: { income: 100000, expenses: 60000 },
  previous: { totals: { income: 90000, expenses: 50000 }, label: 'в прошлом месяце' },
  top: { name: 'Продукты', percent: 40 },
  shift: null,
};

describe('periodBalanceSentence', () => {
  it('пишет, сколько отложено, и когда расходы больше доходов', () => {
    expect(periodBalanceSentence(facts.totals)).toContain('отложено 40%');
    expect(periodBalanceSentence({ income: 100, expenses: 150 })).toContain('превысили');
    expect(periodBalanceSentence({ income: 0, expenses: 0 })).toBe('Операций за этот период нет.');
    expect(periodBalanceSentence({ income: 0, expenses: 500 })).toBe(`Потрачено 500${NBSP}₸.`);
  });
});

describe('periodChangeSentence', () => {
  it('сравнивает расходы с прошлым периодом в процентах', () => {
    expect(periodChangeSentence(facts)).toBe(
      `Расходы на${NBSP}20${NBSP}% больше, чем в прошлом месяце.`,
    );
    const less = { ...facts, totals: { income: 1, expenses: 25000 } };
    expect(periodChangeSentence(less)).toContain(`в${NBSP}2${NBSP}раза меньше`);
  });

  it('без расходов в прошлом периоде ничего не пишет', () => {
    const none = { ...facts, previous: { ...facts.previous, totals: { income: 0, expenses: 0 } } };
    expect(periodChangeSentence(none)).toBeNull();
  });
});

describe('periodTopSentence и periodOverview', () => {
  it('называет главную категорию и склеивает вывод', () => {
    expect(periodTopSentence(facts)).toContain('на продукты — 40% расходов');
    expect(periodTopSentence({ ...facts, top: null })).toBeNull();
    expect(periodOverview(facts).text).toContain('отложено');
    expect(periodOverview(facts).text).not.toContain('продукты');
  });

  it('оставляет в тексте одно главное предложение после итога', () => {
    const shift = { name: 'Кафе', percent: 40 };
    const text = periodOverview({ ...facts, shift }).text.replaceAll(NBSP, ' ');
    expect(text).toContain('Кафе на 40 % больше');
    expect(text).not.toContain('20 %');
  });
});

describe('periodHeadline', () => {
  it('в заголовок выносит главное: тишину, минус, сдвиг по категории, рост расходов', () => {
    const quiet = { ...facts, totals: { income: 0, expenses: 0 } };
    expect(periodHeadline(quiet)).toBe('Тихий период');
    expect(periodHeadline({ ...facts, totals: { income: 10, expenses: 20 } })).toBe('Ушли в минус');
    const shift = { name: 'Кафе', percent: 40 };
    expect(periodHeadline({ ...facts, shift })).toBe('Категория растёт');
    expect(periodHeadline({ ...facts, shift: { ...shift, percent: -30 } })).toBe(
      'Категория падает',
    );
    expect(periodHeadline(facts)).toBe('Траты выросли');
  });

  it('без заметных перемен пишет спокойный заголовок', () => {
    const same = {
      ...facts,
      previous: { ...facts.previous, totals: { income: 1, expenses: 59000 } },
    };
    expect(periodHeadline(same)).toBe('Всё спокойно');
  });
});

describe('periodShiftSentence и categoryShift', () => {
  it('описывает сдвиг по категории', () => {
    const shift = { name: 'Кафе', percent: 40 };
    expect(periodShiftSentence({ ...facts, shift })).toBe(
      `Кафе на${NBSP}40${NBSP}% больше, чем в прошлом месяце.`,
    );
    expect(periodShiftSentence(facts)).toBeNull();
    const tripled = periodShiftSentence({ ...facts, shift: { name: 'Кафе', percent: 208 } });
    expect(tripled).toContain(`в${NBSP}3${NBSP}раза больше`);
  });

  it('выбирает категорию с самым большим изменением, если оно заметно', () => {
    const current = [
      { categoryId: 'cafe', amount: 150 },
      { categoryId: 'taxi', amount: 1000 },
      { categoryId: 'new', amount: 500 },
    ];
    const before = [
      { categoryId: 'cafe', amount: 100 },
      { categoryId: 'taxi', amount: 990 },
    ];
    expect(categoryShift(current, before)).toEqual({ categoryId: 'cafe', delta: 50, percent: 50 });
    expect(categoryShift(current.slice(1, 2), before)).toBeNull();
  });
});

describe('categoryShifts', () => {
  it('перечисляет заметные изменения от самого большого', () => {
    const current = [
      { categoryId: 'a', amount: 300 },
      { categoryId: 'b', amount: 60 },
    ];
    const before = [
      { categoryId: 'a', amount: 100 },
      { categoryId: 'b', amount: 100 },
    ];
    expect(categoryShifts(current, before).map((shift) => shift.categoryId)).toEqual(['a', 'b']);
  });
});
