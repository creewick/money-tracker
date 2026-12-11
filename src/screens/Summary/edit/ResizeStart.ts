import type { CardSize } from '../../../domain/summaryLayout/CardSize';
import type { CardStep } from '../../../domain/summaryLayout/CardStep';
import type { ResizeBox } from '../../../domain/summaryLayout/ResizeBox';

export type ResizeStart = {
  x: number;
  y: number;
  size: CardSize;
  next: CardSize;
  step: CardStep;
  box: ResizeBox;
  moved: boolean;
};
