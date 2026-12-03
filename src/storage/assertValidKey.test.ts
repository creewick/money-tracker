import { describe, expect, it } from 'vitest';
import { assertValidKey } from './assertValidKey';

describe('assertValidKey', () => {
  it('accepts letters, digits, underscore and dash', () => {
    expect(() => {
      assertValidKey('m_2026-11_0');
    }).not.toThrow();
  });

  it('accepts a key of 128 characters', () => {
    expect(() => {
      assertValidKey('k'.repeat(128));
    }).not.toThrow();
  });

  it.each(['', 'k'.repeat(129), 'app/settings', 'месяц', 'a b'])('rejects «%s»', (key) => {
    expect(() => {
      assertValidKey(key);
    }).toThrow(expect.objectContaining({ code: 'invalid-key' }));
  });
});
