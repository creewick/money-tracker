import { PLAN_OPTIONS } from './PLAN_OPTIONS';
import { PlanOptionGroup } from './PlanOptionGroup';
import type { PlanSectionProps } from './PlanSectionProps';

export function PlanOptionFields(props: PlanSectionProps): React.JSX.Element {
  const groups = PLAN_OPTIONS.map((option) => (
    <PlanOptionGroup key={option.title} {...props} option={option} />
  ));
  return <>{groups}</>;
}
