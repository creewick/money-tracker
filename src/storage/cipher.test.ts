import { beforeEach, describe, expect, it } from 'vitest';
import * as z from 'zod/mini';
import { createLocalStore } from './createLocalStore';
import { readJson } from './readJson';
import { readSnapshot } from './readSnapshot';
import { logicalValues } from './logicalValues';
import { sealPlainValues } from './sealPlainValues';
import type { ValueCipher } from './ValueCipher';
import { withCipher } from './withCipher';
import { withLimits } from './withLimits';
import { writeJson } from './writeJson';

const PREFIX = 'sealed:';
const reversing: ValueCipher = {
  seal: (name, text) => Promise.resolve(`${PREFIX}${name}:${Array.from(text).reverse().join('')}`),
  open: (name, text) =>
    Promise.resolve(
      Array.from(text.slice(`${PREFIX}${name}:`.length))
        .reverse()
        .join(''),
    ),
  needsSealing: (name, text) => name !== 'vault' && !text.startsWith(PREFIX),
};

const plainStore = withLimits(createLocalStore(localStorage, 'c:'));
const sealedStore = withCipher(plainStore, reversing);
const schema = z.object({ name: z.string() });

describe('cipher in storage', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('stores sealed text and reads the value back', async () => {
    await writeJson(sealedStore, 'plans', { name: 'TEST SHOP' });
    const raw = await plainStore.get(['plans_a0']);
    expect(raw.plans_a0?.startsWith(PREFIX)).toBe(true);
    expect(await readJson(sealedStore, 'plans', schema)).toEqual({ name: 'TEST SHOP' });
  });

  it('seals values written before the cipher, except the ones it skips', async () => {
    await writeJson(plainStore, 'plans', { name: 'TEST SHOP' });
    await writeJson(plainStore, 'vault', { name: 'kept' });
    await writeJson(sealedStore, 'accounts', { name: 'done' });
    expect(await sealPlainValues(sealedStore, await readSnapshot(plainStore))).toBe(1);
    const values = logicalValues(await readSnapshot(plainStore));
    expect(values.plans?.startsWith(PREFIX)).toBe(true);
    expect(values.vault).toBe('{"name":"kept"}');
    expect(await readJson(sealedStore, 'plans', schema)).toEqual({ name: 'TEST SHOP' });
  });
});

describe('logicalValues', () => {
  it('joins the parts of every complete value and skips the rest', () => {
    const snapshot = { a: '2', a_0: 'he', a_1: 'llo', b: '2', b_0: 'x', c_0: 'y' };
    expect(logicalValues(snapshot)).toEqual({ a: 'hello' });
  });
});
