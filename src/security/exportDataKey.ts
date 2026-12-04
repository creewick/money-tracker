import { subtleCrypto } from './subtleCrypto';
import { toBase64 } from './toBase64';

export async function exportDataKey(key: CryptoKey): Promise<string> {
  return toBase64(new Uint8Array(await subtleCrypto().exportKey('raw', key)));
}
