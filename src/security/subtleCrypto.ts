const INSECURE_CONTEXT = 'Шифрование работает только по HTTPS или на localhost';

export function subtleCrypto(): SubtleCrypto {
  if (!('subtle' in crypto)) throw new Error(INSECURE_CONTEXT);
  return crypto.subtle;
}
