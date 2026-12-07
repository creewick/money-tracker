import { describe, expect, it } from 'vitest';
import { findOperationsState } from './findOperationsState';

const base = { operations: [], categories: [], today: '2030-03-10' };

describe('findOperationsState', () => {
  it('tells a missing statement from a stale and a fresh one', () => {
    expect(findOperationsState({ ...base, lastStatement: null })).toEqual({ kind: 'empty' });
    expect(findOperationsState({ ...base, lastStatement: '2030-03-07' }).kind).toBe('stale');
    expect(findOperationsState({ ...base, lastStatement: '2030-03-08' }).kind).toBe('sorted');
  });
});
