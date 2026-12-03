import { utf8Length } from './utf8Length';

export function byteLength(text: string): number {
  return Array.from(text).reduce((sum, char) => sum + utf8Length(char), 0);
}
