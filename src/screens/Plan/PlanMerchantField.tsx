import { SelectField } from '../../ui/Form/SelectField';
import type { PlanSectionProps } from './PlanSectionProps';
import { useMerchantOptions } from './useMerchantOptions';

export function PlanMerchantField({ plan, update }: PlanSectionProps): React.JSX.Element {
  const change = (merchantKey: string): void => {
    update({ merchantKey });
  };
  const options = useMerchantOptions();
  return (
    <SelectField label="Продавец" value={plan.merchantKey} options={options} onChange={change} />
  );
}
