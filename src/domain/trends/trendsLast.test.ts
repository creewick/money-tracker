import { describe, expect, it } from 'vitest';
import { trendsLast } from './trendsLast';

describe('trendsLast', () => {
  it('без выбранного месяца и для последнего месяца оставляет дату выписки', () => {
    expect(trendsLast('2026-12-15', null)).toBe('2026-12-15');
    expect(trendsLast('2026-12-15', '2026-12')).toBe('2026-12-15');
  });

  it('для прошлого месяца берёт его последний день', () => {
    expect(trendsLast('2026-12-15', '2026-02')).toBe('2026-02-28');
  });
});
