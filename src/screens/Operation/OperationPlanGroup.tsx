import { planOfOperation } from '../../domain/plans/planOfOperation';
import { usePlans } from '../../state/usePlans';
import { FormGroup } from '../../ui/Form/FormGroup';
import { LinkedPlanRow } from './LinkedPlanRow';
import { NewPlanRow } from './NewPlanRow';
import type { RecordProps } from './RecordProps';

export function OperationPlanGroup({ record }: RecordProps): React.JSX.Element {
  const plan = planOfOperation(usePlans(), record);
  const linked = plan === null ? null : <LinkedPlanRow key="p" record={record} plan={plan} />;
  return (
    <FormGroup>{[linked, <NewPlanRow key="n" record={record} linked={plan !== null} />]}</FormGroup>
  );
}
