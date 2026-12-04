import { openText } from './openText';
import { VAULT_CONTEXT } from './VAULT_CONTEXT';
import type { VaultRecord } from './VaultRecord';

export async function keyOpensVault(key: CryptoKey, record: VaultRecord): Promise<boolean> {
  const sealed = { name: VAULT_CONTEXT.check, text: record.check };
  return openText(key, sealed).then(
    (salt) => salt === record.salt,
    () => false,
  );
}
