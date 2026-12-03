import { useEffect } from 'react';
import { getWebApp } from './getWebApp';

/** Показывает системную кнопку «Назад», пока передан обработчик; null — скрывает. */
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
