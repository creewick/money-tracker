import type { TextItem } from './TextItem';
import type { TextLine } from './TextLine';

const SAME_LINE_TOLERANCE = 2;

type ItemGroup = { page: number; y: number; items: TextItem[] };

export function groupIntoLines(items: readonly TextItem[]): TextLine[] {
  const readable = items.filter((item) => item.text.trim() !== '').sort(byReadingOrder);
  return readable.reduce<ItemGroup[]>(addToGroup, []).map(toTextLine);
}

function byReadingOrder(a: TextItem, b: TextItem): number {
  return a.page - b.page || b.y - a.y || a.x - b.x;
}

function addToGroup(groups: ItemGroup[], item: TextItem): ItemGroup[] {
  const last = groups.at(-1);
  const sameLine = last?.page === item.page && Math.abs(last.y - item.y) <= SAME_LINE_TOLERANCE;
  if (sameLine) last.items.push(item);
  else groups.push({ page: item.page, y: item.y, items: [item] });
  return groups;
}

function toTextLine(group: ItemGroup): TextLine {
  const items = [...group.items].sort((a, b) => a.x - b.x);
  const text = items
    .map((item) => item.text.trim())
    .join(' ')
    .replace(/\s+/g, ' ')
    .trim();
  return { page: group.page, y: group.y, items, text };
}
