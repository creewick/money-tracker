import { useCallback, useState } from 'react';
import type { ScreenId } from './ScreenId';

type ScreenNavigation = {
  screen: ScreenId;
  goHome: () => void;
  openDetails: () => void;
};

export function useScreen(): ScreenNavigation {
  const [screen, setScreen] = useState<ScreenId>('home');
  const goHome = useCallback(() => {
    setScreen('home');
  }, []);
  const openDetails = useCallback(() => {
    setScreen('details');
  }, []);
  return { screen, goHome, openDetails };
}
