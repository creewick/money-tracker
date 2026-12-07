import type { OverviewText } from '../../../domain/overview/OverviewText';
import { HideBadge } from '../edit/HideBadge';
import { OVERVIEW_ID } from './OVERVIEW_ID';
import { OverviewWords } from './OverviewWords';
import styles from './SummaryOverview.module.css';

type Props = { overview: OverviewText; editing: boolean; hidden: boolean };

export function OverviewBlock({ overview, editing, hidden }: Props): React.JSX.Element {
  return (
    <section className={styles.overview}>
      <OverviewWords overview={overview} dim={hidden} />
      {editing ? <HideBadge id={OVERVIEW_ID} hidden={hidden} /> : null}
    </section>
  );
}
