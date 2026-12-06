import { GaugeMark } from './GaugeMark';
import { GaugeMasked } from './GaugeMasked';
import { GaugeMask } from './GaugeMask';
import { useGaugeMaskId } from './useGaugeMaskId';

type Props = { angle: number; forecastShare: number | undefined; revealed: boolean };

export function GaugeLayers({ angle, ...rest }: Props): React.JSX.Element {
  const id = useGaugeMaskId();
  return (
    <>
      <GaugeMask id={id} angle={angle} />
      <GaugeMasked id={id} angle={angle} {...rest} />
      <GaugeMark angle={angle} />
    </>
  );
}
