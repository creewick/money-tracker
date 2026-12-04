import { ENCRYPTION } from './ENCRYPTION';
import { fromBase64 } from './fromBase64';
import { subtleCrypto } from './subtleCrypto';

const USAGES: KeyUsage[] = ['encrypt', 'decrypt'];

export function importDataKey(text: string): Promise<CryptoKey> {
  return subtleCrypto().importKey('raw', fromBase64(text), ENCRYPTION.cipher, true, USAGES);
}
