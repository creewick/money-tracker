import { Donut } from '../../charts/Donut';
import { formatAmount } from '../../domain/format/formatAmount';
import { sumYearMerchants } from '../../domain/year/sumYearMerchants';
import { HeroCenter } from '../Categories/HeroCenter';
import { merchantDonutParts } from '../Year/merchantDonutParts';
import type { YearData } from '../Year/YearData';
import styles from '../Categories/Categories.module.css';

export function YearMerchantsHero({ data }: { data: YearData }): React.JSX.Element {
  const rows = sumYearMerchants(data);
  const total = rows.reduce((sum, row) => sum + row.amount, 0);
  return (
    <div className={styles.hero}>
      <Donut parts={merchantDonutParts(rows, data.categories)} />
      <HeroCenter value={rows.length === 0 ? null : formatAmount(total)} />
    </div>
  );
}
