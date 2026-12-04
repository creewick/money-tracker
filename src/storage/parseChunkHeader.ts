import type { ChunkHeader } from './ChunkHeader';

const HEADER = /^([1-9]\d*)(a|b)?$/;

export function parseChunkHeader(raw: string | undefined): ChunkHeader | null {
  const match = HEADER.exec(raw ?? '');
  if (match === null) return null;
  const slot = match[2] === 'a' || match[2] === 'b' ? match[2] : '';
  return { count: Number(match[1]), slot };
}
