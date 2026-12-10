import { describe, expect, it } from 'vitest';
import { deviationWords } from './deviationWords';

describe('deviationWords', () => {
  it('до двух раз говорит процентами', () => {
    expect(deviationWords(80)).toBe('на 80 % выше');
    expect(deviationWords(-40)).toBe('на 40 % ниже');
  });

  it('от двух раз вверх говорит кратностью', () => {
    expect(deviationWords(757)).toBe('в 9 раз выше');
    expect(deviationWords(100)).toBe('в 2 раза выше');
  });

  it('от двух раз вниз говорит кратностью', () => {
    expect(deviationWords(-50)).toBe('в 2 раза ниже');
    expect(deviationWords(-90)).toBe('в 10 раз ниже');
  });

  it('полное отсутствие трат остаётся процентами', () => {
    expect(deviationWords(-100)).toBe('на 100 % ниже');
  });
});
