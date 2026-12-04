import { getWebApp } from './getWebApp';
import type { TelegramUser } from './TelegramUser';

export function currentTelegramUser(): TelegramUser | null {
  const user = getWebApp()?.initDataUnsafe.user;
  if (user === undefined) return null;
  return { firstName: user.first_name, photoUrl: user.photo_url ?? null };
}
