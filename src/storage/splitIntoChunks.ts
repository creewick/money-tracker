import { utf8Length } from './utf8Length';

type Chunking = { chunks: string[]; current: string; bytes: number };

export function splitIntoChunks(text: string, maxBytes: number): string[] {
  const start: Chunking = { chunks: [], current: '', bytes: 0 };
  const { chunks, current } = Array.from(text).reduce(
    (state, char) => addChar(state, char, maxBytes),
    start,
  );
  return [...chunks, current];
}

function addChar(state: Chunking, char: string, maxBytes: number): Chunking {
  const size = utf8Length(char);
  if (state.bytes + size <= maxBytes)
    return { ...state, current: state.current + char, bytes: state.bytes + size };
  state.chunks.push(state.current);
  return { chunks: state.chunks, current: char, bytes: size };
}
