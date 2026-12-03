type Forms = readonly [one: string, few: string, many: string];

const RULES = new Intl.PluralRules('ru-RU');

export function plural(count: number, [one, few, many]: Forms): string {
  const rule = RULES.select(count);
  if (rule === 'one') return one;
  return rule === 'few' ? few : many;
}
