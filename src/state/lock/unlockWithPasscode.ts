import { dataKeyState } from './dataKeyState';
import { openApp } from './openApp';
import { openWithCode } from './openWithCode';

export async function unlockWithPasscode(code: string): Promise<boolean> {
  const key = await openWithCode(code);
  if (key === null) return false;
  dataKeyState.set(key);
  openApp();
  return true;
}
