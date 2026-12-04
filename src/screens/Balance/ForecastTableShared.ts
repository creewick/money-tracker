import type { ForecastTableProps } from './ForecastTableProps';

export type ForecastTableShared = Pick<
  ForecastTableProps,
  'past' | 'scale' | 'categoryOf' | 'onOpen'
>;
