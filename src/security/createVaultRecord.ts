import type { LockAfter } from '../domain/passcode/LockAfter';
import { aesEncrypt } from './aesEncrypt';
import { deriveCodeKey } from './deriveCodeKey';
import { ENCRYPTION } from './ENCRYPTION';
import { randomBytes } from './randomBytes';
import { sealText } from './sealText';
import { subtleCrypto } from './subtleCrypto';
import { toBase64 } from './toBase64';
import { VAULT_CONTEXT } from './VAULT_CONTEXT';
import type { VaultRecord } from './VaultRecord';

type Lock = { code: string; lockAfter: LockAfter };

export async function createVaultRecord(dataKey: CryptoKey, lock: Lock): Promise<VaultRecord> {
  const salt = toBase64(randomBytes(ENCRYPTION.saltBytes));
  const bytes = new Uint8Array(await subtleCrypto().exportKey('raw', dataKey));
  const codeKey = await deriveCodeKey(lock.code, salt);
  const wrapped = await aesEncrypt(codeKey, { bytes, context: VAULT_CONTEXT.wrappedKey });
  const check = await sealText(dataKey, { name: VAULT_CONTEXT.check, text: salt });
  return { salt, wrappedKey: toBase64(wrapped), check, lockAfter: lock.lockAfter };
}
