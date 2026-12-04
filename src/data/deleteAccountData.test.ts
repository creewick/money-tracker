import { beforeEach, describe, expect, it } from 'vitest';
import { createLocalStore } from '../storage/createLocalStore';
import { withLimits } from '../storage/withLimits';
import { writeJson } from '../storage/writeJson';
import { deleteAccountData } from './deleteAccountData';

const store = withLimits(createLocalStore(localStorage, 'p:'));

describe('deleteAccountData', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('removes every month and history of the account, parts included, and nothing else', async () => {
    await writeJson(store, 'card_a1_2026_11', 'x'.repeat(5000));
    await writeJson(store, 'deposit_a1', []);
    await writeJson(store, 'card_a12_2026_11', []);
    await writeJson(store, 'deposit_a12', []);
    await writeJson(store, 'accounts', []);
    await deleteAccountData(store, 'a1');
    expect((await store.keys()).sort()).toEqual([
      'accounts',
      'accounts_a0',
      'card_a12_2026_11',
      'card_a12_2026_11_a0',
      'deposit_a12',
      'deposit_a12_a0',
    ]);
  });
});
