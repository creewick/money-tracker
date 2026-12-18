import { useEffect, useState, type RefObject } from 'react';
import { attachScrubs } from './attachScrubs';
import { HoldScrub } from './HoldScrub';

type Pick = (clientX: number) => void;

export function useHoldScrub(ref: RefObject<HTMLDivElement | null>, pick: Pick): HoldScrub {
  const [scrub] = useState(() => new HoldScrub());
  useEffect(() => {
    scrub.setPick(pick);
  });
  useEffect(() => attachScrubs(ref.current, scrub), [scrub, ref]);
  return scrub;
}
