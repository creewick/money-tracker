import { ENCRYPTION } from './ENCRYPTION';
import { subtleCrypto } from './subtleCrypto';

const USAGES: KeyUsage[] = ['encrypt', 'decrypt'];

export function generateDataKey(): Promise<CryptoKey> {
  return subtleCrypto().generateKey(
    { name: ENCRYPTION.cipher, length: ENCRYPTION.keyBits },
    true,
    USAGES,
  );
}
