import type { HintGroup } from './HintGroup';
import type { HintSources } from './HintSources';
import { containsText } from './containsText';
import { periodHints } from './periodHints';
import type { SearchHint } from './SearchHint';

const PERIOD_LOOK = { color: 'blue', icon: 'calendar' } as const;

export function searchHints(text: string, sources: HintSources): HintGroup[] {
  const groups: [string, SearchHint[]][] = [
    ['Период', periodLooks(text, sources)],
    ['Счета', accountHints(text, sources)],
    ['Категории', categoryHints(text, sources)],
    ['Продавцы', merchantHints(text, sources)],
  ];
  return groups.filter(([, hints]) => hints.length > 0).map(([title, hints]) => ({ title, hints }));
}

function periodLooks(text: string, { dates }: HintSources): SearchHint[] {
  return periodHints(text, dates).map((chip) => ({ chip, ...PERIOD_LOOK }));
}

function accountHints(text: string, { accounts }: HintSources): SearchHint[] {
  return accounts
    .filter((a) => a.kind === 'card' && containsText(a.name, text))
    .map((a) => ({
      chip: { kind: 'account', id: a.id, label: a.name },
      color: a.color,
      icon: a.icon,
    }));
}

function categoryHints(text: string, { categories }: HintSources): SearchHint[] {
  return categories
    .filter((c) => containsText(c.name, text))
    .map((c) => ({
      chip: { kind: 'category', id: c.id, label: c.name },
      color: c.color,
      icon: c.icon,
    }));
}

function merchantHints(text: string, { merchants, categoryOf }: HintSources): SearchHint[] {
  return merchants
    .filter((m) => containsText(m.name, text))
    .map((m) => {
      const { color, icon } = categoryOf(m.categoryId);
      return { chip: { kind: 'merchant', id: m.key, label: m.name }, color, icon };
    });
}
