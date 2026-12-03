import type { ChangePhrase } from './ChangePhrase';

const MAX_FOOT_CHARS = 36;

export function fitPhrase({ long, short }: ChangePhrase): string {
  return long.length <= MAX_FOOT_CHARS ? long : short;
}
