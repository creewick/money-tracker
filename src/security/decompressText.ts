import { ENCRYPTION } from './ENCRYPTION';
import { streamBytes } from './streamBytes';

export async function decompressText(bytes: Uint8Array<ArrayBuffer>): Promise<string> {
  const plain = await streamBytes(bytes, new DecompressionStream(ENCRYPTION.compression));
  return new TextDecoder().decode(plain);
}
