import { PlanEarlierField } from './PlanEarlierField';
import { PlanShiftField } from './PlanShiftField';
import type { PlanSectionProps } from './PlanSectionProps';

export function PlanWorkdayFields(props: PlanSectionProps): React.JSX.Element {
  return (
    <>
      <PlanEarlierField {...props} />
      <PlanShiftField {...props} />
    </>
  );
}
