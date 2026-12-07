import type { OverviewText } from '../../../domain/overview/OverviewText';
import reorder from '../../../ui/Reorder/Reorder.module.css';
import { RisingText } from './RisingText';
import styles from './SummaryOverview.module.css';

type Props = { overview: OverviewText; dim: boolean };

export function OverviewWords({ overview, dim }: Props): React.JSX.Element {
  return (
    <div className={dim ? reorder.dim : undefined}>
      <h2 key={overview.title} className={styles.title}>
        {overview.title}
      </h2>
      <RisingText key={overview.text} text={overview.text} />
    </div>
  );
}
