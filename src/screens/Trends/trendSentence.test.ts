import { describe, expect, it } from 'vitest';
import type { Trend } from '../../domain/trends/Trend';
import { trendSentence } from './trendSentence';

const BASE: Trend = {
  kind: 'spending',
  categoryId: 'test',
  month: '2026-06',
  cutDay: 8,
  values: [],
  current: 0,
  usual: 0,
  change: 0.4,
  steady: false,
  impact: 0,
};

describe('trendSentence', () => {
  it('growth in percent', () => {
    expect(trendSentence(BASE)).toBe('Траты стали больше на\u00a040%.');
  });

  it('drop in times for count', () => {
    const text = trendSentence({ ...BASE, kind: 'count', change: -0.75 });
    expect(text).toBe('Покупок стало меньше в\u00a04\u00a0раза.');
  });

  it('nothing left', () => {
    expect(trendSentence({ ...BASE, change: -1 })).toBe('Трат пока нет, хотя обычно они есть.');
  });

  it('steady spending', () => {
    expect(trendSentence({ ...BASE, steady: true })).toBe(
      'Траты стабильны: сейчас примерно как обычно.',
    );
  });

  it('income and savings have their own subjects', () => {
    expect(trendSentence({ ...BASE, kind: 'income' })).toBe('Доходы стали больше на\u00a040%.');
    expect(trendSentence({ ...BASE, kind: 'savings', change: -1 })).toBe(
      'Отложить пока нечего, хотя обычно получается.',
    );
  });

  it('weekday names the last such day', () => {
    const weekday: Trend = { ...BASE, kind: 'weekday', categoryId: 'w:4', change: 4 };
    expect(trendSentence(weekday)).toBe(
      'В прошлую пятницу траты были в\u00a05\u00a0раз больше, чем обычно в этот день недели.',
    );
  });

  it('weekday with a drop in percent', () => {
    const weekday: Trend = { ...BASE, kind: 'weekday', categoryId: 'w:0', change: -0.4 };
    expect(trendSentence(weekday)).toBe(
      'В прошлый понедельник траты были на\u00a040% меньше, чем обычно в этот день недели.',
    );
  });
});
