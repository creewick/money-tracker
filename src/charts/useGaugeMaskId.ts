import { useId } from 'react';

const NON_ID_CHARACTERS = /:/g;

export function useGaugeMaskId(): string {
  return `gauge-mask-${useId().replace(NON_ID_CHARACTERS, '')}`;
}
