import { useEffect } from 'react';
import { loadAppState } from '../state/loadAppState';
import { installGlassPress } from '../ui/glassPress/installGlassPress';
import { useBackButton } from '../telegram/useBackButton';
import type { Navigation } from './Navigation';

export function useAppLifecycle(navigation: Navigation): void {
  useBackButton(navigation.screen === null ? null : navigation.back);
  useEffect(() => {
    void loadAppState();
  }, []);
  useEffect(installGlassPress, []);
}
