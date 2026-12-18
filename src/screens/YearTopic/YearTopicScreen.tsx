import type { YearTopic } from '../../domain/year/YearTopic';
import { Page } from '../../ui/Page/Page';
import { Placeholder } from '../../ui/Placeholder/Placeholder';
import { useYearSource } from '../Year/useYearSource';
import { YearTopicPage } from './YearTopicPage';

type Props = { topic: YearTopic; year: string };

export function YearTopicScreen({ topic, year }: Props): React.JSX.Element {
  const source = useYearSource();
  if (source !== null) return <YearTopicPage topic={topic} data={{ ...source, year }} />;
  return <Page title="Итоги года">{<Placeholder text="Выписок пока нет" />}</Page>;
}
