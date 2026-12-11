import { describe, expect, it } from 'vitest';
import { formatShortDate } from './formatShortDate';
import { NBSP } from './NBSP';

describe('formatShortDate', () => {
  it('пишет день недели, число и сокращённый месяц с точкой', () => {
    expect(formatShortDate('2026-12-13')).toBe(`Вс, 13${NBSP}дек.`);
  });

  it('не сокращает месяц, который и так короткий', () => {
    expect(formatShortDate('2026-05-04')).toBe(`Пн, 4${NBSP}мая`);
  });
});
