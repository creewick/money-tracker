import { headFont } from './headFont';
import { measureTextWidth } from './measureTextWidth';

export function measureHeadLabels(labels: readonly string[]): number[] {
  return labels.map((label) => measureTextWidth(label, headFont()));
}
