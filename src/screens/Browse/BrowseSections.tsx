import { AccountsSection } from './AccountsSection';
import { CategoriesSections } from './CategoriesSections';
import { MerchantsSection } from './MerchantsSection';

export function BrowseSections(): React.JSX.Element {
  return (
    <>
      <AccountsSection />
      <CategoriesSections />
      <MerchantsSection />
    </>
  );
}
