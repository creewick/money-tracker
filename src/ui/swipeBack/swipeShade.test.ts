import { describe, expect, it } from 'vitest';
import { swipeShade } from './swipeShade';

describe('swipeShade', () => {
  it('полностью затемняет заднюю страницу, пока новая на месте', () => {
    expect(swipeShade(0, 400)).toBe(1);
  });

  it('ослабляет затемнение по мере ухода страницы', () => {
    expect(swipeShade(100, 400)).toBe(0.75);
  });

  it('снимает затемнение, когда страница ушла за край', () => {
    expect(swipeShade(400, 400)).toBe(0);
    expect(swipeShade(500, 400)).toBe(0);
  });

  it('не делит на ноль при нулевой ширине', () => {
    expect(swipeShade(10, 0)).toBe(1);
  });
});
