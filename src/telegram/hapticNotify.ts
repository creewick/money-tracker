import { getWebApp } from './getWebApp';

export function hapticNotify(type: 'error' | 'success' | 'warning'): void {
  getWebApp()?.HapticFeedback.notificationOccurred(type);
}
