import { useSwitch } from '../useSwitch';

type Pick = { tapped: boolean; pick: () => void };

export function usePick(select: (id: string) => void, id: string): Pick {
  const tapped = useSwitch();
  const pick = (): void => {
    tapped.show();
    select(id);
  };
  return { tapped: tapped.on, pick };
}
