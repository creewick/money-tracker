import { Page } from '../../ui/Page/Page';
import { findTrendLook } from '../Trends/findTrendLook';
import { useTrendsCardContext } from '../Trends/useTrendsCardContext';
import { SubjectTrendsBody } from './SubjectTrendsBody';
import { useSubjectTrendCards } from './useSubjectTrendCards';

export function SubjectTrendsScreen({ subject }: { subject: string }): React.JSX.Element {
  const cards = useSubjectTrendCards(subject);
  const title = findTrendLook(subject, useTrendsCardContext()).name;
  return (
    <Page title={title} snug>
      {<SubjectTrendsBody cards={cards} />}
    </Page>
  );
}
