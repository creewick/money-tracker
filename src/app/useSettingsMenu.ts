import { useCallback } from 'react';
import { useSettingsButton } from '../telegram/useSettingsButton';
import type { Navigation } from './Navigation';

export function useSettingsMenu(navigation: Navigation, enabled: boolean): void {
  const { open, screen } = navigation;
  const openSettings = useCallback(() => {
    open({ name: 'settings' });
  }, [open]);
  const alreadyOpen = screen?.name === 'settings';
  useSettingsButton(enabled && !alreadyOpen ? openSettings : null);
}
