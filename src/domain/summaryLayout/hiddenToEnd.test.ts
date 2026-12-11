import { describe, expect, it } from 'vitest';
import { EMPTY_SUMMARY_LAYOUT } from './EMPTY_SUMMARY_LAYOUT';
import { hiddenToEnd } from './hiddenToEnd';

const IDS = ['a', 'b', 'c', 'd'];

describe('hiddenToEnd', () => {
  it('переносит скрытые карточки в конец, сохраняя порядок остальных', () => {
    const layout = { ...EMPTY_SUMMARY_LAYOUT, order: ['a', 'b', 'c', 'd'], hidden: ['b', 'a'] };
    expect(hiddenToEnd(layout, IDS).order).toEqual(['c', 'd', 'a', 'b']);
  });

  it('ничего не меняет без скрытых карточек', () => {
    const layout = { ...EMPTY_SUMMARY_LAYOUT, order: ['d', 'a', 'b', 'c'] };
    expect(hiddenToEnd(layout, IDS).order).toEqual(['d', 'a', 'b', 'c']);
  });

  it('учитывает новые карточки, которых ещё нет в сохранённом порядке', () => {
    const layout = { ...EMPTY_SUMMARY_LAYOUT, order: ['b'], hidden: ['b'] };
    expect(hiddenToEnd(layout, IDS).order).toEqual(['a', 'c', 'd', 'b']);
  });
});
