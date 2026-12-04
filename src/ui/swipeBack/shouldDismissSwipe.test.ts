import { describe, expect, it } from 'vitest';
import { shouldDismissSwipe } from './shouldDismissSwipe';

describe('shouldDismissSwipe', () => {
  it('закрывает, если страницу утянули дальше порога', () => {
    expect(shouldDismissSwipe({ offset: 200, width: 400, velocity: 0 })).toBe(true);
  });

  it('возвращает, если утянули мало и медленно', () => {
    expect(shouldDismissSwipe({ offset: 100, width: 400, velocity: 0.1 })).toBe(false);
  });

  it('закрывает быстрым рывком даже с малого смещения', () => {
    expect(shouldDismissSwipe({ offset: 40, width: 400, velocity: 0.9 })).toBe(true);
  });

  it('возвращает, если палец резко повели обратно', () => {
    expect(shouldDismissSwipe({ offset: 300, width: 400, velocity: -0.9 })).toBe(false);
  });
});
