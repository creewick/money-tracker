import { ENCRYPTION } from './ENCRYPTION';
import { randomBytes } from './randomBytes';
import { subtleCrypto } from './subtleCrypto';

type Plain = { bytes: Uint8Array<ArrayBuffer>; context: string };

export async function aesEncrypt(key: CryptoKey, { bytes, context }: Plain): Promise<Uint8Array> {
  const iv = randomBytes(ENCRYPTION.ivBytes);
  const params = { name: ENCRYPTION.cipher, iv, additionalData: new TextEncoder().encode(context) };
  const sealed = new Uint8Array(await subtleCrypto().encrypt(params, key, bytes));
  const result = new Uint8Array(iv.length + sealed.length);
  result.set(iv);
  result.set(sealed, iv.length);
  return result;
}
