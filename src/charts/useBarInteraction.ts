import { useEffect, useState, type MouseEvent } from 'react';
import { attachScrubs } from './attachScrubs';
import type { BarTarget } from './BarTarget';
import { HoldScrub } from './HoldScrub';
import { pickBarAt } from './pickBarAt';

export function useBarInteraction(target: BarTarget): (event: MouseEvent) => void {
  const [scrub] = useState(() => new HoldScrub());
  useEffect(() => {
    scrub.setPick(bindPick(target));
  });
  useEffect(() => attachScrubs(target.ref.current, scrub), [scrub, target.ref]);
  return (event) => {
    if (!scrub.takeClickGuard()) pickBarAt(target, event.clientX, true);
  };
}

function bindPick(target: BarTarget): (clientX: number) => void {
  return (clientX) => {
    pickBarAt(target, clientX, false);
  };
}
