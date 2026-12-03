import type { OperationRecord } from '../../domain/search/OperationRecord';
import { OperationList } from '../../ui/OperationList/OperationList';
import { ShowMoreButton } from '../Browse/ShowMoreButton';
import { usePaged } from '../Browse/usePaged';

type Props = { records: readonly OperationRecord[]; today: string };

export function PagedOperationList({ records, today }: Props): React.JSX.Element {
  const { shown, showMore } = usePaged(records);
  return (
    <>
      <OperationList records={shown} today={today} />
      {showMore === null ? null : <ShowMoreButton onClick={showMore} />}
    </>
  );
}
