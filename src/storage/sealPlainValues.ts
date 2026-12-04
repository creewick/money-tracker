import type { KeyValueStore } from './KeyValueStore';
import { logicalValues } from './logicalValues';
import type { Snapshot } from './readSnapshot';
import { writeChunked } from './writeChunked';

export async function sealPlainValues(store: KeyValueStore, snapshot: Snapshot): Promise<number> {
  const { cipher } = store;
  if (cipher === undefined) return 0;
  const values = Object.entries(logicalValues(snapshot));
  const plain = values.filter(([key, text]) => cipher.needsSealing(key, text));
  for (const [key, text] of plain) await writeChunked(store, key, await cipher.seal(key, text));
  return plain.length;
}
