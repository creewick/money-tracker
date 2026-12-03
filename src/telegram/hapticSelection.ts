import { getWebApp } from './getWebApp';

export function hapticSelection(): void {
  getWebApp()?.HapticFeedback.selectionChanged();
}
