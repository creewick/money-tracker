import { useEffect } from 'react';
import { API_VERSIONS } from './apiVersions';
import { telegramApp } from './telegramApp';

export function useSettingsButton(onOpen: (() => void) | null): void {
  useEffect(() => {
    const button = telegramApp(API_VERSIONS.settingsButton)?.SettingsButton;
    if (button === undefined || onOpen === null) return undefined;
    button.onClick(onOpen).show();
    return () => {
      button.offClick(onOpen).hide();
    };
  }, [onOpen]);
}
