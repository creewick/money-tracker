import { storage } from '../../app/storage';
import { deleteKeys } from '../../data/deleteKeys';
import { isSecurityKey } from '../../storage/isSecurityKey';
import { reloadAppState } from '../reloadAppState';

export async function eraseAppData(): Promise<void> {
  await deleteKeys(storage, (key) => !isSecurityKey(key));
  await reloadAppState();
}
