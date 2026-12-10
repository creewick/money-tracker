import { rootFontSize } from './rootFontSize';

const DEFAULT_ROOT_FONT_SIZE = 17;

export function rootScale(): number {
  return rootFontSize() / DEFAULT_ROOT_FONT_SIZE;
}
