import { plansByNextDate } from '../../domain/plans/plansByNextDate';
import { plansOfOperation } from '../../domain/plans/plansOfOperation';
import { localToday } from '../../state/localToday';
import { usePlans } from '../../state/usePlans';
import { FormGroup } from '../../ui/Form/FormGroup';
import { LinkedPlanRow } from './LinkedPlanRow';
import { NewPlanRow } from './NewPlanRow';
import type { RecordProps } from './RecordProps';

export function OperationPlanGroup({ record }: RecordProps): React.JSX.Element {
  const linked = plansByNextDate(plansOfOperation(usePlans(), record), localToday());
  const rows = linked.map((p) => <LinkedPlanRow key={p.plan.id} record={record} {...p} />);
  const add = <NewPlanRow key="n" record={record} linked={rows.length > 0} />;
  return <FormGroup>{[...rows, add]}</FormGroup>;
}
