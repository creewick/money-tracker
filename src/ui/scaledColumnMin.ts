import { rootScale } from './rootScale';

const MIN_COLUMN_WIDTH_AT_DEFAULT_SIZE = 48;

export function scaledColumnMin(): number {
  return MIN_COLUMN_WIDTH_AT_DEFAULT_SIZE * rootScale();
}
