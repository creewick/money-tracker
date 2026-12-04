import { describe, expect, it } from 'vitest';
import { formatFullDate } from '../format/formatFullDate';
import { planScheduleText } from './planScheduleText';

const plain = (text: string): string => text.replace(/\s/g, ' ');

describe('planScheduleText', () => {
  it('описывает повтор', () => {
    const at = (repeat: 'month' | 'week' | 'year' | 'once', date = '2026-07-10') =>
      plain(planScheduleText({ repeat, date }, '2026-07-01'));
    expect(at('month')).toBe('каждый месяц, 10-го');
    expect(at('week')).toBe('каждую неделю в пятницу');
    expect(at('year')).toBe('каждый год, 10 июля');
    expect(at('once')).toBe('10 июля');
    expect(at('once', '2027-01-05')).toBe('5 января 2027');
  });
});

describe('formatFullDate', () => {
  it('день, месяц и год', () => {
    expect(plain(formatFullDate('2026-07-10'))).toBe('10 июля 2026');
  });
});
