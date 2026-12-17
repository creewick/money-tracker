import { afterEach, describe, expect, it } from 'vitest';
import * as z from 'zod/mini';
import { generateDataKey } from '../security/generateDataKey';
import { sealText } from '../security/sealText';
import { createMemoryStore } from '../storage/createMemoryStore';
import { readJson } from '../storage/readJson';
import { readSnapshot } from '../storage/readSnapshot';
import { withCipher } from '../storage/withCipher';
import { writeJson } from '../storage/writeJson';
import { dataKeyState } from './lock/dataKeyState';
import { vaultCipher } from './lock/vaultCipher';
import { snapshotStore } from './snapshotStore';

describe('snapshotStore', () => {
  afterEach(() => {
    dataKeyState.set(null);
  });

  it('reads sealed values from a snapshot of the encrypted storage', async () => {
    dataKeyState.set(await generateDataKey());
    const source = withCipher(createMemoryStore({}), vaultCipher);
    await writeJson(source, 'card_a1_2026_11', { merchant: 'TEST SHOP' });
    const snapshot = await readSnapshot(source);
    expect(snapshot.card_a1_2026_11_a0?.startsWith('e1:')).toBe(true);
    const value = await readJson(
      snapshotStore(snapshot),
      'card_a1_2026_11',
      z.object({ merchant: z.string() }),
    );
    expect(value).toEqual({ merchant: 'TEST SHOP' });
  });

  it('opens a sealed value followed by a stale plain tail from an interrupted migration', async () => {
    const key = await generateDataKey();
    dataKeyState.set(key);
    const name = 'card_a1_2026_11';
    const text = JSON.stringify({ merchant: 'TEST SHOP' });
    const sealed = await sealText(key, { name, text });
    const snapshot = {
      [name]: '3',
      [`${name}_0`]: sealed,
      [`${name}_1`]: '"2026-11-02",-500,"TEST CAFE"]]',
      [`${name}_2`]: ',"balances":[]}',
    };
    const value = await readJson(snapshotStore(snapshot), name, z.object({ merchant: z.string() }));
    expect(value).toEqual({ merchant: 'TEST SHOP' });
  });
});
