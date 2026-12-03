import { describe, expect, it } from 'vitest';
import { assertValidValue } from './assertValidValue';

describe('assertValidValue', () => {
  it('accepts a value of 4096 characters', () => {
    expect(() => {
      assertValidValue('k', 'x'.repeat(4096));
    }).not.toThrow();
  });

  it('rejects a value of 4097 characters', () => {
    expect(() => {
      assertValidValue('k', 'x'.repeat(4097));
    }).toThrow(expect.objectContaining({ code: 'value-too-long' }));
  });
});
