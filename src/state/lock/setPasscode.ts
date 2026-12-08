import { storage } from '../../app/storage';
import { saveVault } from '../../data/saveVault';
import { chosenLockAfter } from '../../domain/passcode/chosenLockAfter';
import { createVaultRecord } from '../../security/createVaultRecord';
import { generateDataKey } from '../../security/generateDataKey';
import { dataKeyState } from './dataKeyState';
import { vaultState } from './vaultState';

export async function setPasscode(code: string): Promise<void> {
  const lockAfter = chosenLockAfter(vaultState.get());
  const dataKey = dataKeyState.get() ?? (await generateDataKey());
  const record = await createVaultRecord(dataKey, { code, lockAfter });
  await saveVault(storage, record);
  vaultState.set(record);
  dataKeyState.set(dataKey);
}
