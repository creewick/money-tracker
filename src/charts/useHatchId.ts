import { useId } from 'react';

const NON_ID_CHARACTERS = /:/g;

export function useHatchId(): string {
  return `hatch-${useId().replace(NON_ID_CHARACTERS, '')}`;
}
