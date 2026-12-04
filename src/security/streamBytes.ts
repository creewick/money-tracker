import { byteStream } from './byteStream';

export async function streamBytes(
  bytes: Uint8Array<ArrayBuffer>,
  transform: CompressionStream | DecompressionStream,
): Promise<Uint8Array<ArrayBuffer>> {
  const piped = byteStream(bytes).pipeThrough(transform);
  return new Uint8Array(await new Response(piped).arrayBuffer());
}
