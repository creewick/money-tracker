import type { RefObject } from 'react';

export type PillSettle = {
  strip: RefObject<HTMLElement | null>;
  shown: RefObject<number>;
  onIndex: (index: number) => void;
};
