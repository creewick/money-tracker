import { Placeholder } from '../../ui/Placeholder/Placeholder';
import type { YearData } from '../Year/YearData';
import { merchantEntries } from './merchantEntries';
import { YearAmountTable } from './YearAmountTable';

export function YearMerchantsBody({ data }: { data: YearData }): React.JSX.Element {
  const entries = merchantEntries(data);
  if (entries.length === 0) return <Placeholder text="Операций нет" />;
  return <YearAmountTable title={data.year} entries={entries} />;
}
