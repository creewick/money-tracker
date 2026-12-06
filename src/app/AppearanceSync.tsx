import { useEffect } from 'react';
import { useAppearance } from '../state/useAppearance';
import { flagAttribute } from './flagAttribute';

export function AppearanceSync(): null {
  const appearance = useAppearance();
  const transparency = flagAttribute(appearance.reduceTransparency);
  const motion = flagAttribute(appearance.reduceMotion);
  useEffect(() => {
    document.documentElement.dataset.reduceTransparency = transparency;
    document.documentElement.dataset.reduceMotion = motion;
  }, [transparency, motion]);
  return null;
}
