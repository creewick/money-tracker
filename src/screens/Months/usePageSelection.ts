import { useState } from 'react';

type Pick = { key: string; index: number };
type Selection = { selected: number | null; setSelected: (index: number | null) => void };

export function usePageSelection(key: string): Selection {
  const [pick, setPick] = useState<Pick | null>(null);
  const selected = pick !== null && pick.key === key ? pick.index : null;
  const setSelected = (index: number | null): void => {
    setPick(index === null ? null : { key, index });
  };
  return { selected, setSelected };
}
