import { useOpenScreen } from '../../app/useOpenScreen';
import { SectionLink } from '../../ui/Section/SectionLink';

export function AllMerchantsLink(): React.JSX.Element {
  return <SectionLink label="Все" onClick={useOpenScreen({ name: 'merchants' })} />;
}
