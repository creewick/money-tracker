import { describe, expect, it } from 'vitest';
import { byteLength } from './byteLength';
import { splitIntoChunks } from './splitIntoChunks';

describe('splitIntoChunks', () => {
  it('cuts by UTF-8 bytes, so Cyrillic and ₸ never push a part over the limit', () => {
    const text = `${'Покупка ₸ '.repeat(500)}end`;
    const parts = splitIntoChunks(text, 4096);
    expect(parts.join('')).toBe(text);
    expect(parts.every((part) => byteLength(part) <= 4096)).toBe(true);
    expect(parts.length).toBeGreaterThan(Math.ceil(text.length / 4096));
  });

  it('keeps an empty value as a single empty part', () => {
    expect(splitIntoChunks('', 4096)).toEqual(['']);
  });
});
