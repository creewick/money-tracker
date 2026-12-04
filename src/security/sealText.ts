import { aesEncrypt } from './aesEncrypt';
import { compressText } from './compressText';
import { ENCRYPTION } from './ENCRYPTION';
import type { SealedValue } from './SealedValue';
import { toBase64 } from './toBase64';

export async function sealText(key: CryptoKey, { name, text }: SealedValue): Promise<string> {
  const sealed = await aesEncrypt(key, { bytes: await compressText(text), context: name });
  return `${ENCRYPTION.sealedPrefix}${toBase64(sealed)}`;
}
