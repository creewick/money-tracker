import { ENCRYPTION } from './ENCRYPTION';

export function isSealed(text: string): boolean {
  return text.startsWith(ENCRYPTION.sealedPrefix);
}
