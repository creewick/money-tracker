import type { ChangeEvent } from 'react';

export function onSelectValue(
  handler: (value: string) => void,
): (event: ChangeEvent<HTMLSelectElement>) => void {
  return (event) => {
    handler(event.target.value);
  };
}
