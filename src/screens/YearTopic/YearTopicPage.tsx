import type { YearTopic } from '../../domain/year/YearTopic';
import type { YearData } from '../Year/YearData';
import { YEAR_TOPIC_PAGES } from './YEAR_TOPIC_PAGES';

type Props = { topic: YearTopic; data: YearData };

export function YearTopicPage({ topic, data }: Props): React.JSX.Element {
  const Page = YEAR_TOPIC_PAGES[topic];
  return <Page data={data} />;
}
