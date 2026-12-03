import { useState } from 'react';

type Switch = { on: boolean; show: () => void; hide: () => void };

export function useSwitch(): Switch {
  const [on, setOn] = useState(false);
  return { on, show: setTo(setOn, true), hide: setTo(setOn, false) };
}

function setTo(set: (value: boolean) => void, value: boolean): () => void {
  return () => {
    set(value);
  };
}
