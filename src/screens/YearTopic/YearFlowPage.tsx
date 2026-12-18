import type { YearFlow } from '../../domain/year/YearFlow';
import { Page } from '../../ui/Page/Page';
import type { YearData } from '../Year/YearData';
import { YEAR_FLOW_LOOKS } from './YEAR_FLOW_LOOKS';
import { YearCategoryTable } from './YearCategoryTable';
import { YearFlowChart } from './YearFlowChart';

type Props = { data: YearData; flow: YearFlow };

export function YearFlowPage({ data, flow }: Props): React.JSX.Element {
  return (
    <Page title={YEAR_FLOW_LOOKS[flow].title} aside={<YearFlowChart data={data} flow={flow} />}>
      <YearCategoryTable data={data} flow={flow} />
    </Page>
  );
}
