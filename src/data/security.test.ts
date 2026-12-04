import { beforeEach, describe, expect, it } from 'vitest';
import { NO_LOCKOUT } from '../domain/passcode/NO_LOCKOUT';
import { createLocalStore } from '../storage/createLocalStore';
import { isSecurityKey } from '../storage/isSecurityKey';
import { withLimits } from '../storage/withLimits';
import { deleteKeys } from './deleteKeys';
import { loadLockout } from './loadLockout';
import { loadVault } from './loadVault';
import { saveLockout } from './saveLockout';
import { saveVault } from './saveVault';

const store = withLimits(createLocalStore(localStorage, 's:'));
const record = { salt: 'c2FsdA==', wrappedKey: 'a2V5', check: 'e1:Y2hlY2s=', lockAfter: 5 };

describe('security data', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('saves and loads the vault record', async () => {
    expect(await loadVault(store)).toBeNull();
    await saveVault(store, record);
    expect(await loadVault(store)).toEqual(record);
    await saveVault(store, { ...record, lockAfter: null });
    expect((await loadVault(store))?.lockAfter).toBeNull();
  });

  it('starts without lockout and remembers failures', async () => {
    expect(await loadLockout(store)).toEqual(NO_LOCKOUT);
    await saveLockout(store, { failures: 5, until: 60_000 });
    expect(await loadLockout(store)).toEqual({ failures: 5, until: 60_000 });
  });

  it('deletes everything but the security keys', async () => {
    await saveVault(store, record);
    await saveLockout(store, NO_LOCKOUT);
    await store.set('accounts', '[]');
    await store.set('card_a1_2026_11', '[]');
    await deleteKeys(store, (key) => !isSecurityKey(key));
    expect((await store.keys()).every(isSecurityKey)).toBe(true);
    expect(await loadVault(store)).toEqual(record);
  });
});

describe('isSecurityKey', () => {
  it('matches the vault and lockout keys with their parts only', () => {
    expect(['vault', 'vault_0', 'lockout', 'lockout_1'].every(isSecurityKey)).toBe(true);
    expect(['accounts', 'plans_0', 'vaults'].some(isSecurityKey)).toBe(false);
  });
});
