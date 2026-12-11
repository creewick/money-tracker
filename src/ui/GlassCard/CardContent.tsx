import { CardArt } from './CardArt';
import { CardFoot } from './CardFoot';
import { CardMain } from './CardMain';
import type { GlassCardProps } from './GlassCardProps';

export function CardContent(props: GlassCardProps): React.JSX.Element {
  return (
    <>
      <CardMain {...props} />
      <CardArt art={props.art} shape={props.artShape} />
      <CardFoot foot={props.foot} beside={props.footBeside === true} />
    </>
  );
}
