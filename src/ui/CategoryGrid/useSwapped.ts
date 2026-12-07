import { useState } from 'react';

type Swapped = { now: string; was: string | null };

export function useSwapped(id: string): Swapped {
  const [swapped, setSwapped] = useState<Swapped>({ now: id, was: null });
  if (swapped.now !== id) setSwapped({ now: id, was: swapped.now });
  return swapped;
}
