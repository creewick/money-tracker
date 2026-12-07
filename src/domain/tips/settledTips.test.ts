import { describe, expect, it } from 'vitest';
import { settledTips } from './settledTips';

describe('settledTips', () => {
  it('closes nothing before the first statement', () => {
    expect(settledTips({ accounts: 0, operations: 0, unsorted: 0 })).toEqual([]);
  });

  it('waits for operations before judging whether they are sorted', () => {
    expect(settledTips({ accounts: 1, operations: 0, unsorted: 0 })).toEqual(['upload']);
    expect(settledTips({ accounts: 1, operations: 5, unsorted: 2 })).toEqual(['upload']);
  });

  it('closes the sorting tip when everything has a category', () => {
    expect(settledTips({ accounts: 1, operations: 5, unsorted: 0 })).toEqual([
      'upload',
      'unsorted',
    ]);
  });
});
