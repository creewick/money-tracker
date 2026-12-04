import { useEffect, useState, type MouseEvent } from 'react';
import { attachScrubs } from './attachScrubs';
import type { BalanceTarget } from './BalanceTarget';
import { HoldScrub } from './HoldScrub';
import { pickBalanceAt } from './pickBalanceAt';

export function useBalanceInteraction(target: BalanceTarget): (event: MouseEvent) => void {
  const [scrub] = useState(() => new HoldScrub());
  useEffect(() => {
    scrub.setPick(bindPick(target));
  });
  useEffect(() => attachScrubs(target.ref.current, scrub), [scrub, target.ref]);
  return (event) => {
    if (!scrub.takeClickGuard()) pickBalanceAt(target, event.clientX, true);
  };
}

function bindPick(target: BalanceTarget): (clientX: number) => void {
  return (clientX) => {
    pickBalanceAt(target, clientX, false);
  };
}
