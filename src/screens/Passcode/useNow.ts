import { useEffect, useState } from 'react';

const TICK_MS = 1000;

export function useNow(until: number): number {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => tickUntil(until, setNow), [until]);
  return now;
}

function tickUntil(until: number, setNow: (now: number) => void): () => void {
  const id = window.setInterval(() => {
    setNow(Date.now());
    if (Date.now() >= until) window.clearInterval(id);
  }, TICK_MS);
  return () => {
    window.clearInterval(id);
  };
}
