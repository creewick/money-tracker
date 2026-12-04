import { AccountsSection } from './AccountsSection';
import { CategoriesSections } from './CategoriesSections';
import { ChartsSection } from './ChartsSection';
import { MerchantsSection } from './MerchantsSection';

export function BrowseSections(): React.JSX.Element {
  return (
    <>
      <AccountsSection />
      <ChartsSection />
      <CategoriesSections />
      <MerchantsSection />
    </>
  );
}
