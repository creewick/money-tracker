import type { Plan } from '../../domain/plans/Plan';
import { DeletePlanButton } from './DeletePlanButton';
import { PlanCategorySection } from './PlanCategorySection';
import { PlanMainFields } from './PlanMainFields';
import { PlanMatchFields } from './PlanMatchFields';
import { PlanOptionFields } from './PlanOptionFields';
import { PlanScheduleFields } from './PlanScheduleFields';
import { usePlanUpdate } from './usePlanUpdate';

const SECTIONS = [
  PlanMainFields,
  PlanScheduleFields,
  PlanOptionFields,
  PlanCategorySection,
  PlanMatchFields,
];

export function PlanEditor({ plan }: { plan: Plan }): React.JSX.Element {
  const props = { plan, update: usePlanUpdate(plan.id) };
  const sections = SECTIONS.map((Part) => <Part key={Part.name} {...props} />);
  return <>{[...sections, <DeletePlanButton key="delete" plan={plan} />]}</>;
}
