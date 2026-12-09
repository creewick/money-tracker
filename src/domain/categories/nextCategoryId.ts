import { UNCATEGORIZED } from './UNCATEGORIZED';

export function nextCategoryId(currentId: string, pickedId: string): string {
  return pickedId === currentId ? UNCATEGORIZED : pickedId;
}
