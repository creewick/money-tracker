import { useState } from 'react';

type Toggle = { on: boolean; toggle: () => void };

export function useToggle(): Toggle {
  const [on, setOn] = useState(false);
  return {
    on,
    toggle: () => {
      setOn(!on);
    },
  };
}
