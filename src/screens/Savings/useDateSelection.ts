import { useState } from 'react';

type Pick = { key: string; date: string };
type Selection = { selected: string | null; setSelected: (date: string | null) => void };

export function useDateSelection(key: string): Selection {
  const [pick, setPick] = useState<Pick | null>(null);
  const selected = pick !== null && pick.key === key ? pick.date : null;
  const setSelected = (date: string | null): void => {
    setPick(date === null ? null : { key, date });
  };
  return { selected, setSelected };
}
