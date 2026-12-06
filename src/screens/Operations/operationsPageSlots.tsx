import type { ReactNode } from 'react';
import { ChartSection } from './ChartSection';
import { ModeBar } from './ModeBar';
import { OperationsTitleEnd } from './OperationsTitleEnd';
import type { ViewProps } from './ViewProps';

type Slots = { aside: ReactNode; end: ReactNode; start?: ReactNode };

export function operationsPageSlots(view: ViewProps): Slots {
  const slots = { aside: <ChartSection {...view} />, end: <OperationsTitleEnd {...view} /> };
  return view.wide ? { ...slots, start: <ModeBar {...view} /> } : slots;
}
