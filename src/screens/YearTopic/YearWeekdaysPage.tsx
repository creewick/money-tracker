import { Page } from '../../ui/Page/Page';
import type { YearData } from '../Year/YearData';
import { weekdayEntries } from './weekdayEntries';
import { YearAmountTable } from './YearAmountTable';
import { YearWeekdayChart } from './YearWeekdayChart';

export function YearWeekdaysPage({ data }: { data: YearData }): React.JSX.Element {
  return (
    <Page title="Дни недели" aside={<YearWeekdayChart data={data} />}>
      <YearAmountTable title={data.year} entries={weekdayEntries(data)} />
    </Page>
  );
}
