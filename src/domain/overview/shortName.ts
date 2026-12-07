import { OVERVIEW_RULES } from './OVERVIEW_RULES';

export function shortName(name: string): string {
  const { maxNameLength } = OVERVIEW_RULES;
  return name.length <= maxNameLength ? name : `${name.slice(0, maxNameLength - 1).trimEnd()}…`;
}
