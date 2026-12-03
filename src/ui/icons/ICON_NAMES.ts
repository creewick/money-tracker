import { ICON_PATHS } from './ICON_PATHS.generated';
import type { IconName } from './IconName';
import { isIconName } from './isIconName';

const INTERFACE_ONLY = new Set<string>(['calendar', 'list']);

export const ICON_NAMES: readonly IconName[] = Object.keys(ICON_PATHS)
  .filter(isIconName)
  .filter((name) => !INTERFACE_ONLY.has(name));
