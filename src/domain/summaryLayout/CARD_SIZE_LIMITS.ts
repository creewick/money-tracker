import type { CardSize } from './CardSize';

export const CARD_SIZE_LIMITS: Readonly<Record<string, readonly CardSize[]>> = {
  payday: ['small', 'wide'],
};
