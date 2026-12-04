import { openWithCode } from './openWithCode';

export async function checkPasscode(code: string): Promise<boolean> {
  return (await openWithCode(code)) !== null;
}
