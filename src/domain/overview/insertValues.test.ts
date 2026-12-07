import { describe, expect, it } from 'vitest';
import { insertValues } from './insertValues';

describe('insertValues', () => {
  it('writes a category in lower case inside a sentence only', () => {
    const values = { категория: 'Игры' };
    expect(insertValues('На {категория} ушло.', values)).toBe('На игры ушло.');
    expect(insertValues('{категория} растут. {категория} тоже.', values)).toBe(
      'Игры растут. Игры тоже.',
    );
  });

  it('keeps abbreviations and other names as they are', () => {
    const values = { категория: 'АЗС', платёж: 'Test Shop' };
    expect(insertValues('На {категория} и {платёж}.', values)).toBe('На АЗС и Test Shop.');
  });
});
