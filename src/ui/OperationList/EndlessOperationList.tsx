import type { OperationRecord } from '../../domain/search/OperationRecord';
import { OperationList } from './OperationList';
import { useRevealMore } from './useRevealMore';

type Props = { records: readonly OperationRecord[]; today: string };

/** Список операций без кнопки «Показать ещё»: следующие строки дорисовываются при прокрутке. */
export function EndlessOperationList({ records, today }: Props): React.JSX.Element {
  const { limit, sentinel } = useRevealMore();
  const list = <OperationList key="l" records={records.slice(0, limit)} today={today} />;
  const more =
    limit < records.length ? <div key={limit} ref={sentinel} aria-hidden="true" /> : null;
  return <>{[list, more]}</>;
}
