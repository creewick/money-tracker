import type { YearData } from '../Year/YearData';
import { YearFlowPage } from './YearFlowPage';

export function YearIncomePage({ data }: { data: YearData }): React.JSX.Element {
  return <YearFlowPage data={data} flow="income" />;
}
