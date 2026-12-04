import { createMemoryStore } from '../storage/createMemoryStore';
import type { KeyValueStore } from '../storage/KeyValueStore';
import type { Snapshot } from '../storage/readSnapshot';
import { withCipher } from '../storage/withCipher';
import { vaultCipher } from './lock/vaultCipher';

export function snapshotStore(snapshot: Snapshot): KeyValueStore {
  return withCipher(createMemoryStore(snapshot), vaultCipher);
}
