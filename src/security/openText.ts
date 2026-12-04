import { aesDecrypt } from './aesDecrypt';
import { decompressText } from './decompressText';
import { ENCRYPTION } from './ENCRYPTION';
import { fromBase64 } from './fromBase64';
import type { SealedValue } from './SealedValue';

export async function openText(key: CryptoKey, { name, text }: SealedValue): Promise<string> {
  const bytes = fromBase64(text.slice(ENCRYPTION.sealedPrefix.length));
  return decompressText(await aesDecrypt(key, { bytes, context: name }));
}
