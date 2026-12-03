import type { SearchChip } from './SearchChip';

const REPLACING = new Set<SearchChip['kind']>(['merchant', 'period']);

export function addSearchChip(chips: readonly SearchChip[], chip: SearchChip): SearchChip[] {
  const same = (c: SearchChip): boolean =>
    c.kind === chip.kind && (REPLACING.has(chip.kind) || c.id === chip.id);
  return [...chips.filter((c) => !same(c)), chip];
}
