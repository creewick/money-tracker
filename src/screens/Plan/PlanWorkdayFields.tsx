import { PlanEarlierField } from './PlanEarlierField';
import type { PlanFieldProps } from './PlanFieldProps';
import { PlanShiftField } from './PlanShiftField';

export function PlanWorkdayFields(props: PlanFieldProps): React.JSX.Element {
  return (
    <>
      <PlanEarlierField {...props} />
      <PlanShiftField {...props} />
    </>
  );
}
