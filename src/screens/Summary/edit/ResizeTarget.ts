import type { CardSize } from '../../../domain/summaryLayout/CardSize';
import type { ResizeGhost } from './ResizeGhost';

export type ResizeTarget = {
  id: string;
  size: CardSize;
  frameRect: () => DOMRect | undefined;
  onGhost: (ghost: ResizeGhost | null) => void;
};
