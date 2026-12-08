import { describe, expect, it } from 'vitest';
import { overviewCandidates } from './overviewCandidates';
import { history, input, spend } from './overview.testing';

const idsOf = (...args: Parameters<typeof input>): string[] =>
  overviewCandidates(input(...args)).map((c) => c.id);

describe('overviewCandidates', () => {
  it('asks for a statement when there are no operations', () => {
    expect(idsOf([])).toContain('no-data');
  });

  it('notices a faster and a slower pace', () => {
    expect(idsOf(history(20000))).toContain('pace-high');
    expect(idsOf(history(2000))).toContain('pace-low');
    expect(idsOf(history(10000))).toContain('pace-usual');
  });

  it('drops timely situations and asks for a new statement when data is old', () => {
    const ids = idsOf(history(2000), '2026-11-06');
    expect(ids).toContain('stale');
    expect(ids).not.toContain('pace-low');
  });

  it('counts this week’s unsorted operations', () => {
    const fiveFrom = (day: number): string[] =>
      idsOf([0, 1, 2, 3, 4].map((n) => spend(`2026-11-${String(day + n)}`, 100, 'none')));
    expect(fiveFrom(16)).toContain('unsorted');
    expect(fiveFrom(10)).not.toContain('unsorted');
  });

  it('compares unsorted money with this week’s spending', () => {
    const week = [spend('2026-11-16', 10000), spend('2026-11-17', 2000, 'none')];
    expect(idsOf([spend('2026-11-02', 100000), ...week])).toContain('unsorted');
  });

  it('leaves no placeholder in any text', () => {
    const texts = overviewCandidates(input(history(20000))).flatMap((c) => c.variants);
    const shown = texts.flatMap((variant) => (variant === null ? [] : [variant.text]));
    expect(shown.filter((text) => /[{[|]/.test(text))).toEqual([]);
  });
});
