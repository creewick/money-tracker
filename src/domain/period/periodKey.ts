import type { Period } from './Period';

export function periodKey({ kind, id }: Period): string {
  return `${kind}:${id}`;
}
