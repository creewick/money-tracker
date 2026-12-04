import { describe, expect, it } from 'vitest';
import { createVaultRecord } from './createVaultRecord';
import { exportDataKey } from './exportDataKey';
import { fromBase64 } from './fromBase64';
import { generateDataKey } from './generateDataKey';
import { importDataKey } from './importDataKey';
import { isSealed } from './isSealed';
import { keyOpensVault } from './keyOpensVault';
import { openText } from './openText';
import { openVaultRecord } from './openVaultRecord';
import { sealText } from './sealText';
import { toBase64 } from './toBase64';

const TEXT = JSON.stringify({ merchant: 'TEST SHOP', note: 'Тестовая заметка', amount: -500 });

describe('sealText / openText', () => {
  it('round-trips a value and hides its contents', async () => {
    const key = await generateDataKey();
    const sealed = await sealText(key, { name: 'plans', text: TEXT });
    expect(isSealed(sealed)).toBe(true);
    expect(sealed).not.toContain('TEST SHOP');
    expect(await openText(key, { name: 'plans', text: sealed })).toBe(TEXT);
  });

  it('refuses a value moved under another key or opened with another key', async () => {
    const key = await generateDataKey();
    const sealed = await sealText(key, { name: 'plans', text: TEXT });
    await expect(openText(key, { name: 'accounts', text: sealed })).rejects.toThrow();
    await expect(
      openText(await generateDataKey(), { name: 'plans', text: sealed }),
    ).rejects.toThrow();
  });

  it('compresses repetitive data', async () => {
    const key = await generateDataKey();
    const long = TEXT.repeat(50);
    expect((await sealText(key, { name: 'k', text: long })).length).toBeLessThan(long.length / 4);
  });
});

describe('vault record', () => {
  it('gives the data key back only for the right code', async () => {
    const key = await generateDataKey();
    const record = await createVaultRecord(key, { code: '1234', lockAfter: 5 });
    expect(record.lockAfter).toBe(5);
    expect(await openVaultRecord(record, '4321')).toBeNull();
    const opened = await openVaultRecord(record, '1234');
    expect(opened).not.toBeNull();
    if (opened === null) return;
    expect(await exportDataKey(opened)).toBe(await exportDataKey(key));
  });

  it('salts every record', async () => {
    const key = await generateDataKey();
    const [first, second] = await Promise.all([
      createVaultRecord(key, { code: '0000', lockAfter: null }),
      createVaultRecord(key, { code: '0000', lockAfter: null }),
    ]);
    expect(first.wrappedKey).not.toBe(second.wrappedKey);
  });
});

describe('keyOpensVault', () => {
  it('tells the vault key from a stale one', async () => {
    const key = await generateDataKey();
    const record = await createVaultRecord(key, { code: '1234', lockAfter: 5 });
    expect(await keyOpensVault(key, record)).toBe(true);
    expect(await keyOpensVault(await generateDataKey(), record)).toBe(false);
  });
});

describe('data key text', () => {
  it('survives export and import', async () => {
    const key = await generateDataKey();
    const text = await exportDataKey(key);
    expect(await exportDataKey(await importDataKey(text))).toBe(text);
  });
});

describe('base64', () => {
  it('round-trips bytes', () => {
    expect(toBase64(new Uint8Array([104, 105]))).toBe('aGk=');
    expect(Array.from(fromBase64('aGk='))).toEqual([104, 105]);
  });
});
