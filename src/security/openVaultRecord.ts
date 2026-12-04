import { aesDecrypt } from './aesDecrypt';
import { deriveCodeKey } from './deriveCodeKey';
import { fromBase64 } from './fromBase64';
import { importDataKey } from './importDataKey';
import { toBase64 } from './toBase64';
import { VAULT_CONTEXT } from './VAULT_CONTEXT';
import type { VaultRecord } from './VaultRecord';

export async function openVaultRecord(
  record: VaultRecord,
  code: string,
): Promise<CryptoKey | null> {
  const codeKey = await deriveCodeKey(code, record.salt);
  const sealed = { bytes: fromBase64(record.wrappedKey), context: VAULT_CONTEXT.wrappedKey };
  const raw = await aesDecrypt(codeKey, sealed).catch(() => null);
  return raw === null ? null : importDataKey(toBase64(raw));
}
