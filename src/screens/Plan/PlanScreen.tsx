import { usePlans } from '../../state/usePlans';
import { Page } from '../../ui/Page/Page';
import { Placeholder } from '../../ui/Placeholder/Placeholder';
import { PlanEditor } from './PlanEditor';
import { useDropBlankPlan } from './useDropBlankPlan';

export function PlanScreen({ planId }: { planId: string }): React.JSX.Element {
  const plan = usePlans().find((p) => p.id === planId);
  useDropBlankPlan(planId);
  if (plan === undefined)
    return <Page title="Платёж">{<Placeholder text="Платёж не найден" />}</Page>;
  return (
    <Page title={plan.name === '' ? 'Новый платёж' : plan.name}>{<PlanEditor plan={plan} />}</Page>
  );
}
