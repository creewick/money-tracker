import type { CardSize } from '../../domain/summaryLayout/CardSize';
import { CardArt } from './CardArt';
import { cardArtShape } from './cardArtShape';
import { CardFoot } from './CardFoot';
import { CardMain } from './CardMain';
import type { GlassCardProps } from './GlassCardProps';

type Props = GlassCardProps & { size: CardSize };

export function CardContent(props: Props): React.JSX.Element {
  const shape = cardArtShape(props.artShape, props.size, props.side === true);
  return (
    <>
      <CardMain {...props} />
      <CardArt art={props.art} shape={shape} bleed={props.bleed === true} />
      <CardFoot foot={props.foot} bare={props.bare === true} lift={props.lift === true} />
    </>
  );
}
