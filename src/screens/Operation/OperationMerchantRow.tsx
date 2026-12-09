import { useOpenScreen } from '../../app/useOpenScreen';
import { useMerchantTitle } from '../../state/useMerchantTitle';
import { ListRow } from '../../ui/ListRow/ListRow';
import type { RecordProps } from './RecordProps';

export function OperationMerchantRow({ record }: RecordProps): React.JSX.Element {
  const open = useOpenScreen({ name: 'merchant', merchantKey: record.merchantKey });
  return <ListRow title="Продавец" value={useMerchantTitle(record.operation)} onClick={open} />;
}
