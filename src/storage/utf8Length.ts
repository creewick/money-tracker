const ONE_BYTE = 0x80;
const TWO_BYTES = 0x800;
const THREE_BYTES = 0x10000;
const MAX_BYTES = 4;

export function utf8Length(char: string): number {
  const code = char.codePointAt(0) ?? 0;
  if (code < ONE_BYTE) return 1;
  if (code < TWO_BYTES) return 2;
  return code < THREE_BYTES ? MAX_BYTES - 1 : MAX_BYTES;
}
