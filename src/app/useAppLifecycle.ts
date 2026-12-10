import { useEffect } from 'react';
import { loadAppState } from '../state/loadAppState';
import { lockState } from '../state/lock/lockState';
import { useValueStore } from '../state/useValueStore';
import { installDynamicType } from '../ui/dynamicType/installDynamicType';
import { installGlassPress } from '../ui/glassPress/installGlassPress';
import { useBackButton } from '../telegram/useBackButton';
import type { Navigation } from './Navigation';
import { useOnFirstOpen } from './useOnFirstOpen';
import { useSettingsMenu } from './useSettingsMenu';

export function useAppLifecycle(navigation: Navigation): void {
  const open = useValueStore(lockState) === 'open';
  useBackButton(navigation.screen === null || !open ? null : navigation.back);
  useSettingsMenu(navigation, open);
  useOnFirstOpen(open, loadAppState);
  useEffect(installGlassPress, []);
  useEffect(installDynamicType, []);
}
