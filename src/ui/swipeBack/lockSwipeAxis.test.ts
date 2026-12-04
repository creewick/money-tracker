import { describe, expect, it } from 'vitest';
import { lockSwipeAxis } from './lockSwipeAxis';

describe('lockSwipeAxis', () => {
  it('ждёт, пока палец не сдвинется достаточно', () => {
    expect(lockSwipeAxis(4, 3)).toBe('pending');
  });

  it('узнаёт свайп вправо', () => {
    expect(lockSwipeAxis(20, 8)).toBe('back');
  });

  it('отдаёт вертикальное движение прокрутке', () => {
    expect(lockSwipeAxis(8, 20)).toBe('other');
    expect(lockSwipeAxis(12, -12)).toBe('other');
  });

  it('не реагирует на свайп влево', () => {
    expect(lockSwipeAxis(-20, 0)).toBe('other');
  });
});
