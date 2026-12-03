import { useEffect } from 'react';
import { getWebApp } from './getWebApp';

export function useBackButton(onBack: (() => void) | null): void {
  useEffect(() => {
    const button = getWebApp()?.BackButton;
    if (button === undefined || onBack === null) return undefined;
    button.onClick(onBack).show();
    return () => {
      button.offClick(onBack).hide();
    };
  }, [onBack]);
}
