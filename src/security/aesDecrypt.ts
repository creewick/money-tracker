import { ENCRYPTION } from './ENCRYPTION';
import { subtleCrypto } from './subtleCrypto';

type Sealed = { bytes: Uint8Array<ArrayBuffer>; context: string };

export async function aesDecrypt(
  key: CryptoKey,
  { bytes, context }: Sealed,
): Promise<Uint8Array<ArrayBuffer>> {
  const iv = bytes.slice(0, ENCRYPTION.ivBytes);
  const additionalData = new TextEncoder().encode(context);
  const params = { name: ENCRYPTION.cipher, iv, additionalData };
  const data = bytes.slice(ENCRYPTION.ivBytes);
  return new Uint8Array(await subtleCrypto().decrypt(params, key, data));
}
