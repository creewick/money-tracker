import { rootFontSize } from './rootFontSize';

export function rowFont(): string {
  return `400 ${String(rootFontSize())}px -apple-system, system-ui, sans-serif`;
}
