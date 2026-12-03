import { useOpenScreen } from '../../app/useOpenScreen';
import { WideLinkTile } from './WideLinkTile';

export function AllMerchantsLink(): React.JSX.Element {
  const openAll = useOpenScreen({ name: 'merchants' });
  return <WideLinkTile title="Показать всех продавцов" onClick={openAll} />;
}
