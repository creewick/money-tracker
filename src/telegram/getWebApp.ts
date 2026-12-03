import type { WebApp } from '@twa-dev/types';

export function getWebApp(): WebApp | null {
  return window.Telegram?.WebApp ?? null;
}
