import { describe, expect, it } from 'vitest';
import { NBSP } from '../format/NBSP';
import { bindPrepositions } from './bindPrepositions';

describe('bindPrepositions', () => {
  it('ties a preposition to the next word', () => {
    expect(bindPrepositions('На счетах и в копилке')).toBe(`На${NBSP}счетах и в${NBSP}копилке`);
  });

  it('leaves word endings alone', () => {
    expect(bindPrepositions('Расход за день')).toBe(`Расход за${NBSP}день`);
    expect(bindPrepositions('Запас меньше')).toBe('Запас меньше');
  });
});
