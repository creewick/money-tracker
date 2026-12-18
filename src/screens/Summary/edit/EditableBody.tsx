import type { ReactNode } from 'react';
import { periodKey } from '../../../domain/period/periodKey';
import type { PeriodChoice } from '../period/PeriodChoice';
import type { SummaryBodyProps } from './SummaryBodyProps';
import { SummaryBody } from './SummaryBody';

type Props = SummaryBodyProps & { choice: PeriodChoice; year: ReactNode };

export function EditableBody({ choice, year, ...body }: Props): React.JSX.Element {
  return <>{year ?? <SummaryBody key={periodKey(choice.period)} {...body} />}</>;
}
