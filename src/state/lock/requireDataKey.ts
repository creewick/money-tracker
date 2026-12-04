import { dataKeyState } from './dataKeyState';

export function requireDataKey(): CryptoKey {
  const key = dataKeyState.get();
  if (key === null) throw new Error('Данные зашифрованы: сначала введите код-пароль');
  return key;
}
