import { ENCRYPTION } from './ENCRYPTION';
import { fromBase64 } from './fromBase64';
import { subtleCrypto } from './subtleCrypto';

const { derivation, digest, iterations, cipher, keyBits } = ENCRYPTION;

export async function deriveCodeKey(code: string, salt: string): Promise<CryptoKey> {
  const subtle = subtleCrypto();
  const base = await subtle.importKey('raw', new TextEncoder().encode(code), derivation, false, [
    'deriveKey',
  ]);
  const params = { name: derivation, hash: digest, iterations, salt: fromBase64(salt) };
  const target = { name: cipher, length: keyBits };
  return subtle.deriveKey(params, base, target, false, ['encrypt', 'decrypt']);
}
