import { describe, expect, it } from 'vitest';
import { commentOf } from './commentOf';

const operation = { key: '', date: '', amount: 0, type: 'buy', merchant: '', note: 'x' } as const;

describe('commentOf', () => {
  it('is only what the user wrote, not the statement note', () => {
    expect(commentOf(operation)).toBe('');
    expect(commentOf({ ...operation, userNote: ' TEST ' })).toBe('TEST');
  });
});
