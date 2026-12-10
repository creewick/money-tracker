import { applyDynamicType } from './applyDynamicType';

export function installDynamicType(): () => void {
  applyDynamicType();
  document.addEventListener('visibilitychange', applyDynamicType);
  return () => {
    document.removeEventListener('visibilitychange', applyDynamicType);
  };
}
