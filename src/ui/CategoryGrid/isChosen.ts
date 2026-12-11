import type { CategoryGridProps } from './CategoryGridProps';

export function isChosen({ chosen, selected }: CategoryGridProps, id: string): boolean {
  return chosen === undefined ? id === selected : chosen.includes(id);
}
