import { useEffect } from 'react';
import { installDynamicType } from '../ui/dynamicType/installDynamicType';
import { installGlassPress } from '../ui/glassPress/installGlassPress';
import { useLockLifecycle } from './useLockLifecycle';

export function useShellEffects(): void {
  useLockLifecycle();
  useEffect(installGlassPress, []);
  useEffect(installDynamicType, []);
}
