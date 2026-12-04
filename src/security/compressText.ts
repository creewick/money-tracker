import { ENCRYPTION } from './ENCRYPTION';
import { streamBytes } from './streamBytes';

export function compressText(text: string): Promise<Uint8Array<ArrayBuffer>> {
  const bytes = new TextEncoder().encode(text);
  return streamBytes(bytes, new CompressionStream(ENCRYPTION.compression));
}
