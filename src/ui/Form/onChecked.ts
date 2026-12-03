import type { ChangeEvent } from 'react';

export function onChecked(
  handler: (checked: boolean) => void,
): (event: ChangeEvent<HTMLInputElement>) => void {
  return (event) => {
    handler(event.target.checked);
  };
}
