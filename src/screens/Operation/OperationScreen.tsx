import { Page } from '../../ui/Page/Page';
import { Placeholder } from '../../ui/Placeholder/Placeholder';
import { OperationEditor } from './OperationEditor';
import { useOperationRecord } from './useOperationRecord';

type Props = { accountId: string; operationKey: string };

export function OperationScreen({ accountId, operationKey }: Props): React.JSX.Element {
  const record = useOperationRecord(accountId, operationKey);
  const content =
    record === undefined ? (
      <Placeholder text="Операция не найдена" />
    ) : (
      <OperationEditor record={record} />
    );
  return <Page title="Операция">{content}</Page>;
}
