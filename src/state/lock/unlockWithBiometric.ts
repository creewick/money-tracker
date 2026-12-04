import { importDataKey } from '../../security/importDataKey';
import { keyOpensVault } from '../../security/keyOpensVault';
import type { VaultRecord } from '../../security/VaultRecord';
import { authenticateBiometric } from '../../telegram/authenticateBiometric';
import { getBiometrics } from '../../telegram/getBiometrics';
import { isBiometricEnabled } from '../../telegram/isBiometricEnabled';
import { vaultState } from './vaultState';
import { whileBiometricBusy } from './whileBiometricBusy';

export async function unlockWithBiometric(): Promise<CryptoKey | null> {
  const manager = await getBiometrics();
  const record = vaultState.get();
  if (manager === null || record === null || !isBiometricEnabled(manager)) return null;
  const token = await whileBiometricBusy(() => authenticateBiometric(manager));
  return token === null ? null : vaultKeyFrom(token, record);
}

async function vaultKeyFrom(token: string, record: VaultRecord): Promise<CryptoKey | null> {
  const key = await importDataKey(token).catch(() => null);
  return key !== null && (await keyOpensVault(key, record)) ? key : null;
}
