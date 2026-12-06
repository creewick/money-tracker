import { EVEN_SHARE } from './EVEN_SHARE';
import type { FoodFigures } from './FoodFigures';
import type { FoodVerdictText } from './FoodVerdictText';

const NOTICEABLE = 0.05;
const PERCENT = 100;
const NO_FOOD: FoodVerdictText = { title: 'Трат на еду нет', sub: '' };

function percent(share: number): string {
  return `${String(Math.round(share * PERCENT))}%`;
}

function titleOf(share: number, usual: number | null): string {
  const diff = share - (usual ?? EVEN_SHARE);
  if (usual !== null && Math.abs(diff) <= NOTICEABLE) return 'Как обычно';
  return diff > 0 ? 'Больше вне дома' : 'Больше дома';
}

export function foodVerdict({ share, usual }: FoodFigures): FoodVerdictText {
  if (share === null) return NO_FOOD;
  const tail = usual === null ? '' : `, обычно ${percent(usual)}`;
  return { title: titleOf(share, usual), sub: `Вне дома ${percent(share)}${tail}` };
}
