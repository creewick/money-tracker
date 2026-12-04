import { storage } from '../../app/storage';
import { saveVault } from '../../data/saveVault';
import { PASSCODE } from '../../domain/passcode/PASSCODE';
import { createVaultRecord } from '../../security/createVaultRecord';
import { generateDataKey } from '../../security/generateDataKey';
import { dataKeyState } from './dataKeyState';
import { vaultState } from './vaultState';

export async function setPasscode(code: string): Promise<void> {
  const lockAfter = vaultState.get()?.lockAfter ?? PASSCODE.defaultLockAfterMinutes;
  const dataKey = dataKeyState.get() ?? (await generateDataKey());
  const record = await createVaultRecord(dataKey, { code, lockAfter });
  await saveVault(storage, record);
  vaultState.set(record);
  dataKeyState.set(dataKey);
}
