import { ICON_PATHS } from './ICON_PATHS.generated';
import type { IconName } from './IconName';
import { isIconName } from './isIconName';

export const ICON_NAMES: readonly IconName[] = Object.keys(ICON_PATHS).filter(isIconName);
