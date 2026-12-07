import { describe, expect, it } from 'vitest';
import { createLastResult } from './createLastResult';

describe('createLastResult', () => {
  it('stays fresh until a part of the key changes', () => {
    const data = {};
    const result = createLastResult<number>();
    expect(result.isFresh([data])).toBe(false);
    result.keep([data, '2026-12-08'], 1);
    expect(result.isFresh([data, '2026-12-08'])).toBe(true);
    expect(result.isFresh([data, '2026-12-09'])).toBe(false);
    expect(result.latest()).toBe(1);
  });
});
