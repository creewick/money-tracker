import { InputField } from '../../ui/Form/InputField';
import type { PlanSectionProps } from './PlanSectionProps';
import { useAmountText } from './useAmountText';

export function PlanAmountField(props: PlanSectionProps): React.JSX.Element {
  const [text, change] = useAmountText(props);
  const field = { label: 'Сумма, ₸', value: text, inputMode: 'decimal', placeholder: '0' } as const;
  return <InputField {...field} onChange={change} />;
}
