import { useEffect, useState } from 'react';
import { LongPress } from './LongPress';
import type { PressFire } from './PressFire';

export function useLongPress(delay: number, fire: (press: PressFire) => void): LongPress {
  const [press] = useState(() => new LongPress());
  useEffect(() => {
    press.configure(delay, fire);
  });
  return press;
}
